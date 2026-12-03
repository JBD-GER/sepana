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

}

export default nextConfig
