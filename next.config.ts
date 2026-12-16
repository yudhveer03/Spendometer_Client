import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";
const isStaticExport = process.env.NEXT_OUTPUT_EXPORT === "true";

const rawApiUrl = (process.env.NEXT_PUBLIC_API_BASE_URL || "").trim();
let apiOrigin = "";
if (rawApiUrl) {
  try {
    apiOrigin = new URL(rawApiUrl).origin;
  } catch {
    apiOrigin = "";
  }
}

/**
 * Content Security Policy starts in Report-Only mode so you can verify all scripts,
 * Turnstile frames, and future AdSense units without breaking live traffic.
 *
 * Also mirrored in `public/_headers` for static Cloudflare Pages exports.
 */
const cspDirectives = [
  "default-src 'self'",
  [
    "script-src 'self' 'unsafe-inline'",
    !isProd ? "'unsafe-eval'" : "",
    // Uncomment when enabling Cloudflare Turnstile:
    // "https://challenges.cloudflare.com",
    // Uncomment when enabling Google AdSense:
    // "https://pagead2.googlesyndication.com",
    // "https://partner.googleadservices.com",
    // "https://tpc.googlesyndication.com",
    // "https://www.googletagservices.com",
    // "https://adservice.google.com",
    // "https://adservice.google.co.in",
  ]
    .filter(Boolean)
    .join(" "),
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data:",
  [
    "connect-src 'self'",
    apiOrigin,
    // Uncomment when enabling Cloudflare Turnstile:
    // "https://challenges.cloudflare.com",
    // Uncomment when enabling Google AdSense:
    // "https://pagead2.googlesyndication.com",
    // "https://googleads.g.doubleclick.net",
    // "https://ep1.adtrafficquality.google",
  ]
    .filter(Boolean)
    .join(" "),
  [
    "frame-src 'self'",
    // Uncomment when enabling Cloudflare Turnstile:
    // "https://challenges.cloudflare.com",
    // Uncomment when enabling Google AdSense:
    // "https://googleads.g.doubleclick.net",
    // "https://tpc.googlesyndication.com",
    // "https://www.google.com",
  ].join(" "),
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isProd ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  {
    key: "Content-Security-Policy-Report-Only",
    value: cspDirectives,
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains",
  },
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "DENY",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactCompiler: true,
  ...(isStaticExport ? { output: "export" } : {}),
  images: isStaticExport ? { unoptimized: true } : { formats: ["image/avif", "image/webp"] },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(!isStaticExport
    ? {
        async headers() {
          return [
            {
              source: "/(.*)",
              headers: securityHeaders,
            },
          ];
        },
      }
    : {}),
};

export default nextConfig;
