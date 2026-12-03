import type { Metadata } from "next"
import PortalAccess from "./PortalAccess"

export const metadata: Metadata = { title: "Login zum Kundenportal", robots: { index: false, follow: false } }
export const dynamic = "force-dynamic"

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const { next } = await searchParams
  const destination = typeof next === "string" && /^\/(app|advisor|admin|tippgeber|versicherung)(?:[/?#]|$)/.test(next) && !next.includes("\\") ? next : "/app"
  return <PortalAccess next={destination} />
}
