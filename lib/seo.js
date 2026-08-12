// Central place for SEO/base-URL concerns so the production domain is never
// hardcoded across the codebase. Set NEXT_PUBLIC_SITE_URL in .env.local
// (see .env.example) — falls back to localhost for local development.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"
).replace(/\/$/, "");

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalizedPath}`;
}
