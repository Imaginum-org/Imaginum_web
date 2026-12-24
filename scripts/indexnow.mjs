/**
 * Tells Bing, Yandex and other IndexNow search engines that the site changed.
 * Run after a deploy is live: npm run indexnow
 */
const KEY = "a81b0f49212eea4b90b4069fdd24af30"; // public by design: it matches public/a81b0f49212eea4b90b4069fdd24af30.txt
const SITE = "https://www.imaginum.in";

const sitemap = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const proof = await fetch(`${SITE}/${KEY}.txt`);
if (!proof.ok) throw new Error("The key file isn't live yet. Deploy first, then run this again.");

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, urlList }),
});
console.log(`IndexNow: ${res.status} ${res.statusText} for ${urlList.length} pages`);
