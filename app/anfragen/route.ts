import { createHash, randomUUID } from "node:crypto"
import { link, mkdir, readFile, realpath, unlink, writeFile } from "node:fs/promises"
import path from "node:path"

export const runtime = "nodejs"

const MAX_BYTES = 32_000
const rateLimits = new Map<string, { count: number; expires: number }>()
const fail = (error: string, status: number) => Response.json({ ok: false, error }, { status })

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}

type Entry = {
  product: string
  page: string
  fields: Record<string, string | number | boolean>
}

function validate(input: unknown): Entry | null {
  if (!isObject(input) || !isObject(input.fields)) return null
  const { product, page, fields } = input
  if (page !== "/kontakt" || (product !== "Privatkredit" && product !== "Baufinanzierung")) return null
  const { name, email, phone = "", message = "", privacyAccepted, website } = fields
  if (privacyAccepted !== true || website) return null
  if (typeof name !== "string" || !name.trim() || name.length > 150) return null
  if (typeof email !== "string" || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return null
  if (typeof phone !== "string" || phone.length > 40 || typeof message !== "string" || message.length > 4000) return null
  if (phone.trim() && (!/^[+\d\s()/-]+$/.test(phone) || phone.replace(/\D/g, "").length < 6)) return null

  return {
    product,
    page,
    fields: {
      name: name.trim(),
      email: email.trim(),
      ...(phone.trim() && { phone: phone.trim() }),
      ...(message.trim() && { message: message.trim() }),
      privacyAccepted,
    },
  }
}

function inside(directory: string, parent: string) {
  return directory === parent || directory.startsWith(parent + path.sep)
}

async function entryDirectory() {
  const configured = process.env.FORM_ENTRIES_DIR
  if (process.env.NODE_ENV === "production" && !configured) throw new Error("Missing storage directory")
  const directory = path.resolve(configured || ".formulareintraege")
  const publicRoots = ["public", ".next", "out"].map(name => path.resolve(name))
  const checkPrivate = (target: string) => {
    if (publicRoots.some(root => inside(target, root))) throw new Error("Public storage directory")
  }
  checkPrivate(directory)
  await mkdir(directory, { recursive: true, mode: 0o700 })
  const resolved = await realpath(directory)
  checkPrivate(resolved)
  return resolved
}

async function saveEntry(id: string, entry: Entry) {
  const directory = await entryDirectory()
  const file = path.join(directory, id + ".json")
  const temporary = path.join(directory, "." + randomUUID() + ".tmp")
  const record = JSON.stringify({ id, receivedAt: new Date().toISOString(), ...entry }, null, 2)
  try {
    await writeFile(temporary, record + "\n", { flag: "wx", mode: 0o600, flush: true })
    // Publish a complete file atomically, including when two requests retry concurrently.
    try {
      await link(temporary, file)
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error
      const previous = JSON.parse(await readFile(file, "utf8"))
      if (previous.product !== entry.product || previous.page !== entry.page ||
          JSON.stringify(previous.fields) !== JSON.stringify(entry.fields)) {
        return fail("Diese Anfrage wurde bereits mit anderen Angaben gespeichert.", 409)
      }
    }
  } finally {
    await unlink(temporary).catch(error => {
      if (error.code !== "ENOENT") throw error
    })
  }
  return Response.json({ ok: true })
}

async function saveWebsiteLead(id: string, entry: Entry) {
  const site = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!site || !key) throw new Error("Missing database configuration")

  const endpoint = new URL("/rest/v1/webhook_leads", site)
  const headers = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" }
  const fingerprint = createHash("sha256").update(JSON.stringify(entry)).digest("hex")
  const [firstName, ...lastName] = String(entry.fields.name).split(/\s+/)
  const source = "sepana_beratung"
  const row = {
    id,
    source,
    external_lead_id: Number.parseInt(id.replaceAll("-", "").slice(0, 13), 16),
    source_created_at: new Date().toISOString(),
    product_name: entry.product,
    lead_case_type: entry.product === "Privatkredit" ? "konsum" : "baufi",
    first_name: firstName,
    last_name: lastName.join(" ") || null,
    email: entry.fields.email,
    phone: entry.fields.phone || null,
    notes: entry.fields.message || null,
    additional: { origin: "website", page: entry.page, privacyAccepted: true, fingerprint },
  }
  const saved = await fetch(endpoint, { method: "POST", headers, body: JSON.stringify(row), cache: "no-store" })
  if (saved.ok) return Response.json({ ok: true })
  if (saved.status !== 409) throw new Error("Could not save inquiry")

  endpoint.search = new URLSearchParams({ id: "eq." + id, source: "eq." + source, select: "additional->>fingerprint" }).toString()
  const previous = await fetch(endpoint, { headers, cache: "no-store" })
  if (!previous.ok) throw new Error("Could not verify inquiry")
  const rows = await previous.json()
  if (rows[0]?.fingerprint === fingerprint) return Response.json({ ok: true })
  return fail("Diese Anfrage wurde bereits mit anderen Angaben gespeichert.", 409)
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin")
  const url = new URL(request.url)
  // Next can normalize the hostname in request.url. The Host header retains the browser's host.
  const host = request.headers.get("host") || url.host
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL
  const publicOrigin = siteUrl && new URL(siteUrl).origin
  if (!origin || (origin !== `${url.protocol}//${host}` && origin !== publicOrigin)) {
    return fail("Ungültige Anfrage.", 403)
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return fail("Ungültiges Datenformat.", 415)
  const id = request.headers.get("idempotency-key") || ""
  if (!/^[\da-f]{8}-[\da-f]{4}-4[\da-f]{3}-[89ab][\da-f]{3}-[\da-f]{12}$/i.test(id)) return fail("Ungültige Anfrage.", 400)
  const reader = request.body?.getReader()
  if (!reader) return fail("Bitte Angaben ergänzen.", 400)
  let entry
  try {
    const chunks: Uint8Array[] = []
    let size = 0
    while (true) {
      const { done, value } = await reader.read()
      if (done) break
      size += value.byteLength
      if (size > MAX_BYTES) {
        await reader.cancel()
        return fail("Die Anfrage ist zu lang.", 413)
      }
      chunks.push(value)
    }
    entry = validate(JSON.parse(Buffer.concat(chunks).toString("utf8")))
  } catch {
    return fail("Ungültige Anfrage.", 400)
  }
  if (!entry) return fail("Bitte prüfen Sie die Kontaktdaten und bestätigen Sie die Datenschutzhinweise.", 400)

  const now = Date.now()
  for (const [key, limit] of rateLimits) if (limit.expires <= now) rateLimits.delete(key)
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  const sender = String(ip || entry.fields.email || entry.fields.phone)
  const bucket = createHash("sha256").update(sender).digest("hex")
  const limit = rateLimits.get(bucket) ?? { count: 0, expires: now + 60_000 }
  if (limit.count >= 5) return fail("Bitte warten Sie eine Minute und versuchen Sie es erneut.", 429)
  limit.count += 1
  rateLimits.set(bucket, limit)

  try {
    return process.env.VERCEL === "1" ? await saveWebsiteLead(id, entry) : await saveEntry(id, entry)
  } catch {
    return fail("Die Anfrage konnte nicht gespeichert werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@sepana.de.", 503)
  }
}
