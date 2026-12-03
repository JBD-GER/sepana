import type { Metadata } from "next"
import PortalAccess from "../login/PortalAccess"

export const metadata: Metadata = { title: "Passwort zurücksetzen", robots: { index: false, follow: false } }
export const dynamic = "force-dynamic"

export default function ForgotPasswordPage() {
  return <PortalAccess reset />
}
