// Writes public/robots.txt and public/sitemap.xml before each build.
// Site URL defaults to the production domain; override with APP_URL.
// public/google0ef37f357648e48d.html is the Search Console verification file. Never delete it.
import { writeFileSync } from "node:fs";
import { BRAND_NAMES, TAB_META, STATIC_PAGES, pathFor } from "../src/utils/routes.js";

const DEFAULT_SITE = "https://skoda-auto-volkswagen-india-pvt-ltd.vercel.app";
const raw =
  process.env.APP_URL && !process.env.APP_URL.startsWith("MY_") ? process.env.APP_URL : DEFAULT_SITE;
const site = raw.replace(/\/+$/, "");

const paths = ["/"];
for (const brand of Object.keys(BRAND_NAMES)) {
  for (const tab of Object.keys(TAB_META)) paths.push(pathFor({ kind: "app", brand, tab }));
}
for (const page of Object.keys(STATIC_PAGES)) paths.push(`/${page}`);

writeFileSync("public/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`);

const today = new Date().toISOString().slice(0, 10);
const urls = paths
  .map((p) => `  <url><loc>${site}${p}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n");
writeFileSync(
  "public/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log(`[seo] robots.txt and sitemap.xml written with ${paths.length} URLs for ${site}`);
