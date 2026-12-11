import fs from "node:fs";
import path from "node:path";

const KEY = "8f4e2b9c1a7d4e6f9023a5b1c8d7e6f5";
const HOST = "paneventz.com";
const SITEMAP_PATH = path.resolve(import.meta.dirname, "..", "client", "public", "sitemap.xml");

async function main() {
  const xml = fs.readFileSync(SITEMAP_PATH, "utf8");
  const urlList = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g)).map((m) => m[1].trim());
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: `https://${HOST}/${KEY}.txt`,
    urlList,
  };

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  console.log(`IndexNow submitted ${urlList.length} URLs -> HTTP ${res.status}`);
}

main().catch((err) => {
  console.error("IndexNow ping failed:", err);
  process.exit(1);
});
