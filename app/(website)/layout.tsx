import Link from "next/link"
import InviteHashRedirect from "./components/InviteHashRedirect"

export default function PortalLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <InviteHashRedirect />
      <header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl items-center justify-between p-4">
        <Link href="/" className="font-semibold">SEPANA</Link><Link href="/kontakt">Kontakt</Link>
      </div></header>
      <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
      <footer className="mx-auto flex max-w-7xl flex-wrap gap-5 p-4 text-sm">
        <Link href="/impressum">Impressum</Link><Link href="/portal-datenschutz">Datenschutz im Portal</Link><Link href="/">Zur Startseite</Link>
      </footer>
    </div>
  )
}
