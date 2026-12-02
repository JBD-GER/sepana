import type { Metadata, Viewport } from "next"
import "./globals.css"

const base = new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://www.sepana.de")
const title = "Baufinanzierung & Privatkredit in der Region Hannover | SEPANA"
const description = "Persönliche Beratung rund um Immobilienfinanzierung, Privatkredit und Umschuldung. SEPANA aus Barsinghausen in der Region Hannover."

export const metadata: Metadata = {
  metadataBase: base,
  title: { default: title, template: "%s | SEPANA" },
  description,
  applicationName: "SEPANA",
  alternates: { canonical: "./" },
  openGraph: { type: "website", siteName: "SEPANA", locale: "de_DE", images: [{ url: "/og.png", alt: "SEPANA" }] },
  icons: { icon: "/icon.png", apple: "/apple-touch-icon.png" },
  manifest: "/site.webmanifest",
}

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#101e41" }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="de"><body>{children}</body></html>
}
