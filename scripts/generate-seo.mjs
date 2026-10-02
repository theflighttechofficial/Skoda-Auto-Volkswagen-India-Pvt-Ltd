// Writes public/robots.txt and public/sitemap.xml before each build.
// Site URL comes from APP_URL, or Vercel's VERCEL_PROJECT_PRODUCTION_URL.
import { writeFileSync } from "node:fs";
import { BRAND_NAMES, TAB_META, STATIC_PAGES, pathFor } from "../src/utils/routes.js";

const raw =
  process.env.APP_URL && !process.env.APP_URL.startsWith("MY_")
    ? process.env.APP_URL
    : process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "";
const site = raw.replace(/\/+$/, "");

if (!site) {
  console.warn("[seo] APP_URL not set: sitemap.xml skipped, robots.txt written without Sitemap line.");
}

const paths = ["/"];
for (const brand of Object.keys(BRAND_NAMES)) {
  for (const tab of Object.keys(TAB_META)) paths.push(pathFor({ kind: "app", brand, tab }));
}
for (const page of Object.keys(STATIC_PAGES)) paths.push(`/${page}`);

writeFileSync(
  "public/robots.txt",
  `User-agent: *\nAllow: /\nDisallow: /api/\n${site ? `\nSitemap: ${site}/sitemap.xml\n` : ""}`,
);

if (site) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = paths
    .map((p) => `  <url><loc>${site}${p}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n");
  writeFileSync(
    "public/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  console.log(`[seo] sitemap.xml written with ${paths.length} URLs for ${site}`);
}
