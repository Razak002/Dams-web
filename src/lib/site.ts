/**
 * Public site origin used for canonical URLs, the sitemap, robots.txt and
 * structured data. Defaults to production so a missing env var can never
 * leak localhost URLs to search engines. Override with NEXT_PUBLIC_SITE_URL
 * (e.g. http://localhost:3000 in .env.local for local testing).
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.dams.win"
).replace(/\/+$/, "");
