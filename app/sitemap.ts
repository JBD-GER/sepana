import type { MetadataRoute } from "next"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://www.sepana.de"
  return ["/", "/baufinanzierung", "/privatkredit", "/kontakt"].map(path => ({ url: new URL(path, base).href }))
}
