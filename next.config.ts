import type { NextConfig } from "next";

const noIndexHeaders = [
  {
    key: "X-Robots-Tag",
    value: "noindex, nofollow, noarchive, nosnippet, noimageindex",
  },
];

const nextConfig: NextConfig = {
  serverExternalPackages: ["pdfjs-dist"],
  outputFileTracingIncludes: {
    "/api/tippgeber/agreement": ["./lib/tippgeber/fonts/*.ttf", "./public/og.png"],
    "/*": [
      "./node_modules/pdfjs-dist/build/pdf.worker.mjs",
      "./node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs",
    ],
  },
  experimental: {
    proxyClientMaxBodySize: "30mb",
  },
  images: {
    localPatterns: [
      {
        pathname: "/**",
      },
      {
        pathname: "/api/baufi/logo",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/impressum",
        headers: noIndexHeaders,
      },
      {
        source: "/datenschutz",
        headers: noIndexHeaders,
      },
    ];
  },
  async redirects() {
    return [
      { source: "/:path(bewertungen|roadmap|stromvergleich|funnel-vorlage)", destination: "/", permanent: true },
      { source: "/:path(tippgeber-baufinanzierung|tippgeber-privatkredit)", destination: "/kontakt", permanent: true },
      { source: "/kredit-ohne-schufa", destination: "/privatkredit", permanent: true },
      { source: "/kredit-ohne-schufa/:path(geldnot-geloest|landingpage)", destination: "/privatkredit", permanent: true },
      { source: "/onlinekredit", missing: [{ type: "query", key: "caseId" }, { type: "query", key: "access" }, { type: "query", key: "caseRef" }, { type: "query", key: "existing" }, { type: "query", key: "fortsetzen" }, { type: "query", key: "purpose" }], destination: "/privatkredit", permanent: false },
      { source: "/kreditanfrage", destination: "/kontakt", permanent: true },
      { source: "/kreditanfragen", destination: "/kontakt", permanent: true },
      { source: "/baufinanzierung/anfrage", destination: "/kontakt?thema=baufinanzierung", permanent: true },
      { source: "/privatkredit/anfrage", destination: "/kontakt?thema=privatkredit", permanent: true },
      { source: "/baufinanzierung/anschlussfinanzierung", destination: "/baufinanzierung", permanent: true },
      { source: "/privatkredit/:sub(umschulden|hochzeitskredit|kredit-pv-anlage|kredit-pv-analage)", destination: "/privatkredit", permanent: true },
      { source: "/:sub(kredit-pv-anlage|scheidung-kredit)", destination: "/privatkredit", permanent: true },
      { source: "/ratgeber/baufinanzierung/:path*", destination: "/baufinanzierung", permanent: true },
      { source: "/ratgeber/privatkredit/:path*", destination: "/privatkredit", permanent: true },
      { source: "/ratgeber/:path*", destination: "/", permanent: true },
    ]
  },
}

export default nextConfig
