// Tells Bing and other IndexNow search engines which pages are new or changed. Google does not use IndexNow.
// Reads the live sitemap. Sends pages changed in the last 3 days, or every page with "--all".
const site = "https://www.codeclovers.in";
const key = "4bef677ebf25624acbe4771cd2616c62"; // Not a secret: the same text is served at /<key>.txt to prove that the site is ours.

const read = async (url) => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return res.text();
};

if ((await read(`${site}/${key}.txt`)).trim() !== key) throw new Error("The key file is not live yet.");
const since = new Date(Date.now() - 3 * 864e5).toISOString().slice(0, 10);
const pages = [...(await read(`${site}/sitemap.xml`)).matchAll(/<url>[\s\S]*?<\/url>/g)].map(([x]) => ({
  url: x.match(/<loc>(.*?)<\/loc>/)[1], changed: x.match(/<lastmod>(.*?)<\/lastmod>/)?.[1].slice(0, 10) ?? "",
}));
const urlList = pages.filter((p) => process.argv.includes("--all") || p.changed >= since).map((p) => p.url);
if (!urlList.length) {
  console.log("Nothing changed lately.");
} else {
  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
  });
  console.log(`Sent ${urlList.length} pages, answer ${res.status}`);
  if (!res.ok) throw new Error(await res.text());
}
