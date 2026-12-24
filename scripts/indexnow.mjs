#!/usr/bin/env node
// Tells Bing and other IndexNow search engines which pages changed. Run AFTER a deploy: npm run seo:ping
const SITE = 'https://www.nexlab.solutions';
const KEY = '9f52b1563ebe1f36617b1b919c470068'; // public by design: it matches public/9f52b1563ebe1f36617b1b919c470068.txt

const xml = await (await fetch(`${SITE}/sitemap.xml`)).text();
const urlList = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error('No URLs found in the live sitemap');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key: KEY, keyLocation: `${SITE}/${KEY}.txt`, urlList }),
});
console.log(`[indexnow] ${urlList.length} URLs sent, HTTP ${res.status}`);
if (!res.ok) process.exit(1);
