import { writeFile, access } from "node:fs/promises";
await access("out/index.html");
await writeFile("out/.nojekyll", "");
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
if (siteUrl) {
  const escaped = siteUrl.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  await writeFile("out/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${escaped}/</loc></url></urlset>\n`);
  await writeFile("out/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`);
}
console.log("Static export ready in out/ (including .nojekyll).");
