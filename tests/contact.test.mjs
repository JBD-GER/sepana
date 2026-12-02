import assert from "node:assert/strict"
import { randomUUID } from "node:crypto"
import { mkdtemp, readFile, readdir, rm, stat, writeFile } from "node:fs/promises"
import os from "node:os"
import path from "node:path"
import { test } from "node:test"
import { POST } from "../app/anfragen/route.ts"

const origin = "https://www.sepana.de"
const fields = {
  name: "Test Person", email: "test@example.com", phone: "0123456789",
  message: "Neue Einrichtung", privacyAccepted: true,
}
const personal = { product: "Privatkredit", page: "/kontakt", fields }

function submit(body, id = randomUUID(), headers = {}) {
  return POST(new Request(origin + "/anfragen", {
    method: "POST",
    headers: {
      origin, "content-type": "application/json", "idempotency-key": id,
      "x-forwarded-for": randomUUID(), ...headers,
    },
    body: JSON.stringify(body),
  }))
}

test("Das Kontaktformular speichert Einträge privat und bestätigt nur gespeicherte Anfragen", async t => {
  const temp = await mkdtemp(path.join(os.tmpdir(), "sepana-test-"))
  const directory = path.join(temp, "entries")
  const original = process.env.FORM_ENTRIES_DIR
  t.after(async () => {
    if (original === undefined) delete process.env.FORM_ENTRIES_DIR
    else process.env.FORM_ENTRIES_DIR = original
    await rm(temp, { recursive: true, force: true })
  })
  process.env.FORM_ENTRIES_DIR = directory

  await t.test("parallele Wiederholungen erzeugen genau einen vollständigen Eintrag", async () => {
    const id = randomUUID()
    const responses = await Promise.all([submit(personal, id), submit(personal, id)])
    for (const response of responses) assert.equal(response.status, 200)
    assert.deepEqual(await readdir(directory), [id + ".json"])
    const file = path.join(directory, id + ".json")
    const entry = JSON.parse(await readFile(file, "utf8"))
    assert.deepEqual(entry.fields, fields)
    assert.equal(entry.product, "Privatkredit")
    assert.equal(entry.page, personal.page)
    assert.ok(Date.parse(entry.receivedAt))
    assert.equal((await stat(file)).mode & 0o077, 0)
    assert.equal((await submit({ ...personal, fields: { ...fields, message: "Anderes Vorhaben" } }, id)).status, 409)
  })

  await t.test("beide Finanzierungsarten können mit Name und E-Mail angefragt werden", async () => {
    const required = { name: "Test Person", email: "test@example.com", privacyAccepted: true }
    for (const product of ["Privatkredit", "Baufinanzierung"]) {
      const id = randomUUID()
      const response = await submit({ product, page: "/kontakt", fields: required }, id)
      assert.equal(response.status, 200)
      const entry = JSON.parse(await readFile(path.join(directory, id + ".json"), "utf8"))
      assert.deepEqual(entry.fields, required)
      assert.equal(entry.product, product)
      assert.equal(entry.page, "/kontakt")
    }
  })

  await t.test("ungültige Angaben und frühere Anfragewege hinterlassen keine Dateien", async () => {
    const before = await readdir(directory)
    for (const change of [{ name: " " }, { email: "fehler" }, { phone: "------" }, { privacyAccepted: false }, { website: "bot" }]) {
      assert.equal((await submit({ ...personal, fields: { ...fields, ...change } })).status, 400)
    }
    for (const product of ["", "Rückruf"]) {
      assert.equal((await submit({ ...personal, product })).status, 400)
    }
    for (const page of ["/privatkredit/anfrage", "/baufinanzierung/anfrage", "/privatkredit/umschulden", "/scheidung-kredit"]) {
      assert.equal((await submit({ ...personal, page })).status, 400)
    }
    assert.equal((await submit(personal, "../file")).status, 400)
    assert.equal((await submit(personal, randomUUID(), { origin: "https://example.com" })).status, 403)
    assert.equal((await submit({ ...personal, fields: { ...fields, message: "x".repeat(33_000) } })).status, 413)
    assert.deepEqual(await readdir(directory), before)
  })

  await t.test("Schreibfehler melden und erneutes Absenden ermöglichen", async () => {
    const id = randomUUID()
    process.env.FORM_ENTRIES_DIR = path.join(process.cwd(), "public")
    assert.equal((await submit(personal, id)).status, 503)
    process.env.FORM_ENTRIES_DIR = path.join(temp, "file")
    await writeFile(process.env.FORM_ENTRIES_DIR, "")
    assert.equal((await submit(personal, id)).status, 503)
    process.env.FORM_ENTRIES_DIR = directory
    assert.deepEqual(await (await submit(personal, id)).json(), { ok: true })
  })

  await t.test("der ursprüngliche Host bleibt bei normalisierter URL gültig", async () => {
    const request = new Request("http://localhost:3000/anfragen", {
      method: "POST",
      headers: {
        host: "127.0.0.1:3000", origin: "http://127.0.0.1:3000",
        "content-type": "application/json", "idempotency-key": randomUUID(),
      },
      body: JSON.stringify(personal),
    })
    assert.equal((await POST(request)).status, 200)
  })

  await t.test("Anfragebegrenzung pro Absender", async () => {
    const headers = { "x-forwarded-for": "127.0.0.1" }
    for (let i = 0; i < 5; i++) assert.equal((await submit(personal, randomUUID(), headers)).status, 200)
    assert.equal((await submit(personal, randomUUID(), headers)).status, 429)
  })
})

test("Der Vercel-Server speichert Beratungsanfragen im vorhandenen Lead-Eingang", async t => {
  const values = { VERCEL: "1", NEXT_PUBLIC_SUPABASE_URL: "https://example.invalid", SUPABASE_SERVICE_ROLE_KEY: "test-key" }
  const old = Object.fromEntries(Object.keys(values).map(key => [key, process.env[key]]))
  Object.assign(process.env, values)
  t.after(() => {
    for (const [key, value] of Object.entries(old)) {
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
  })
  let record
  t.mock.method(globalThis, "fetch", async (url, options) => {
    assert.equal(url.pathname, "/rest/v1/webhook_leads")
    assert.equal(options.headers.Authorization, "Bearer test-key")
    if (options.method === "POST") {
      if (record) return new Response(null, { status: 409 })
      record = JSON.parse(options.body)
      return new Response(null, { status: 201 })
    }
    assert.equal(url.searchParams.get("id"), "eq." + record.id)
    return Response.json([{ fingerprint: record.additional.fingerprint }])
  })
  const id = randomUUID()
  assert.equal((await submit(personal, id)).status, 200)
  assert.equal(record.id, id)
  assert.equal(record.source, "sepana_beratung")
  assert.equal(record.notes, fields.message)
  assert.equal(record.lead_case_type, "konsum")
  assert.equal(record.additional.privacyAccepted, true)
  assert.equal((await submit(personal, id)).status, 200)
  assert.equal((await submit({ ...personal, product: "Baufinanzierung" }, id)).status, 409)
  globalThis.fetch.mock.mockImplementation(async () => new Response(null, { status: 503 }))
  assert.equal((await submit(personal)).status, 503)
})
