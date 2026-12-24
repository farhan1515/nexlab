#!/usr/bin/env node
// Builds the static, crawlable SEO pages plus sitemap.xml, llms.txt, llms-full.txt, 404.html
// and the homepage fallback block inside index.html.
//
//   npm run seo:build            normal build (refuses to run until prices are confirmed)
//   node scripts/build-seo-pages.mjs --draft   writes the files even with unconfirmed prices
//
// Source of truth: seo/site-data.json (facts and prices) and seo/pages.mjs (page copy).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildPages, buildFaqPage } from '../seo/pages.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pub = path.join(root, 'public');
const d = JSON.parse(fs.readFileSync(path.join(root, 'seo/site-data.json'), 'utf8'));
const draft = process.argv.includes('--draft');

if (!d.priceConfirmed && !draft) {
  console.error(
    '\n[seo] STOP: seo/site-data.json has "priceConfirmed": false.\n' +
      '      The prices in that file are proposed defaults. Review every number,\n' +
      '      then set "priceConfirmed": true and run the build again.\n'
  );
  process.exit(1);
}

const SITE = d.site.url;
const ORG_ID = `${SITE}/#organization`;
const chat = d.contact.freeChatMinutes;

// ---------- helpers ----------
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripTags = (h) =>
  h
    .replace(/<a [^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g, (_, href, t) => `${t.replace(/<[^>]+>/g, '')} (${href.startsWith('/') ? SITE + href : href})`)
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
const ld = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;
const money = (n) => `$${n.toLocaleString('en-CA')} ${d.prices.currency}`;

const pages = buildPages(d);
const faqPage = buildFaqPage(d, pages);
const allPages = [...pages, faqPage];
const url = (slug) => `${SITE}/${slug}`;

// ---------- JSON-LD ----------
const orgNode = () => ({
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: d.site.name,
  url: `${SITE}/`,
  telephone: d.contact.phone,
  email: d.contact.email,
});

function pageGraph(pg) {
  const graph = [orgNode()];
  graph.push({
    '@type': 'WebPage',
    '@id': `${url(pg.slug)}#webpage`,
    url: url(pg.slug),
    name: pg.title,
    description: pg.description,
    inLanguage: 'en-CA',
    isPartOf: { '@type': 'WebSite', name: d.site.name, url: `${SITE}/` },
    about: { '@id': ORG_ID },
    dateModified: d.updated,
    breadcrumb: { '@id': `${url(pg.slug)}#breadcrumb` },
  });
  graph.push({
    '@type': 'BreadcrumbList',
    '@id': `${url(pg.slug)}#breadcrumb`,
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
      { '@type': 'ListItem', position: 2, name: pg.nav, item: url(pg.slug) },
    ],
  });
  if (pg.service) {
    const pr = d.prices[pg.service.priceKey];
    graph.push({
      '@type': 'Service',
      '@id': `${url(pg.slug)}#service`,
      name: pg.service.name,
      serviceType: pg.service.type,
      description: pg.service.description,
      provider: { '@id': ORG_ID },
      areaServed: [
        { '@type': 'City', name: 'Windsor', containedInPlace: { '@type': 'AdministrativeArea', name: 'Ontario' } },
        { '@type': 'City', name: 'Toronto', containedInPlace: { '@type': 'AdministrativeArea', name: 'Ontario' } },
        { '@type': 'Country', name: 'Canada' },
        { '@type': 'Country', name: 'United States' },
      ],
      offers: {
        '@type': 'Offer',
        description: `Starting price. Covers ${pr.scope}.`,
        priceSpecification: { '@type': 'PriceSpecification', minPrice: pr.from, priceCurrency: d.prices.currency },
      },
    });
  }
  if (pg.faq && pg.faq.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url(pg.slug)}#faq`,
      mainEntity: pg.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

// ---------- HTML ----------
const navLinks = [
  ['/#services', 'Services'],
  ['/pricing', 'Pricing'],
  ['/fix-my-ai-app', 'Fix My AI-Built App'],
  ['/about', 'About'],
  ['/score', 'Free Business Score'],
];

function header() {
  return `<header class="top">
  <a class="brand" href="/">NexLab</a>
  <nav aria-label="Main">${navLinks.map(([h, t]) => `<a href="${h}">${esc(t)}</a>`).join('')}</nav>
  <a class="btn" href="${esc(d.contact.bookingUrl)}" rel="noopener">Free ${chat}-min chat</a>
</header>`;
}

function footer() {
  const links = allPages.map((p) => `<li><a href="/${p.slug}">${esc(p.nav)}</a></li>`).join('');
  return `<footer class="foot">
  <div class="wrap">
    <p><strong>NexLab Solutions</strong><br>Web, app and AI automation agency in Windsor, Ontario, Canada.<br>
    <a href="mailto:${esc(d.contact.email)}">${esc(d.contact.email)}</a> · <a href="tel:${esc(d.contact.phoneTel)}">${esc(d.contact.phone)}</a></p>
    <ul>${links}<li><a href="/score">Free Business Score</a></li><li><a href="/">Home</a></li></ul>
    <p class="small">Serving Windsor-Essex in person and clients in Toronto, across Ontario, Canada and the United States remotely. Prices in ${d.prices.currency}. Updated ${esc(d.updated)}.</p>
  </div>
</footer>`;
}

function section(s) {
  let out = `<section><h2>${esc(s.h2)}</h2>`;
  (s.paragraphs || []).forEach((p) => (out += `<p>${p}</p>`));
  if (s.list) {
    const tag = s.ordered ? 'ol' : 'ul';
    out += `<${tag}>${s.list.map((li) => `<li>${li}</li>`).join('')}</${tag}>`;
  }
  if (s.table) {
    out += `<div class="tablewrap"><table><thead><tr>${s.table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>`;
    s.table.rows.forEach((r) => (out += `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`));
    out += `</tbody></table></div>`;
  }
  return out + '</section>';
}

function faqHtml(faq) {
  if (!faq || !faq.length) return '';
  return `<section><h2>Questions people ask</h2>${faq
    .map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`)
    .join('')}</section>`;
}

function cta() {
  return `<section class="cta"><h2>Talk to us for ${chat} minutes, free</h2>
  <p>Tell us what is not working. No sales pitch, no pressure, just honest advice. If we can help, you get a fixed written quote.</p>
  <p><a class="btn big" href="${esc(d.contact.bookingUrl)}" rel="noopener">Book a free chat</a>
  <a class="btn ghost big" href="mailto:${esc(d.contact.email)}">Email us</a>
  <a class="btn ghost big" href="tel:${esc(d.contact.phoneTel)}">Call ${esc(d.contact.phone)}</a></p></section>`;
}

function layout(pg, opts = {}) {
  const canon = url(pg.slug);
  const robots = opts.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1';
  return `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pg.title)}</title>
<meta name="description" content="${esc(pg.description)}">
<meta name="robots" content="${robots}">
${opts.noindex ? '' : `<link rel="canonical" href="${canon}">`}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(d.site.name)}">
<meta property="og:locale" content="en_CA">
<meta property="og:title" content="${esc(pg.title)}">
<meta property="og:description" content="${esc(pg.description)}">
<meta property="og:url" content="${canon}">
<meta property="og:image" content="${SITE}/og-image.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(pg.title)}">
<meta name="twitter:description" content="${esc(pg.description)}">
<meta name="twitter:image" content="${SITE}/og-image.png">
<meta name="theme-color" content="#051020">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="stylesheet" href="/seo.css">
${opts.noindex ? '' : ld(pageGraph(pg))}
</head>
<body>
${header()}
<main class="wrap">
${opts.noindex ? '' : `<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> / <span>${esc(pg.nav)}</span></nav>`}
<h1>${esc(pg.h1)}</h1>
<p class="lead">${esc(pg.lead)}</p>
${(pg.sections || []).map(section).join('\n')}
${faqHtml(pg.faq)}
${opts.noindex ? '' : cta()}
</main>
${footer()}
</body>
</html>
`;
}

// ---------- write pages ----------
const written = [];
for (const pg of allPages) {
  fs.writeFileSync(path.join(pub, `${pg.slug}.html`), layout(pg));
  written.push(`${pg.slug}.html`);
}

// 404 page (served with a real 404 status by Vercel)
fs.writeFileSync(
  path.join(pub, '404.html'),
  layout(
    {
      slug: '404',
      nav: 'Page not found',
      title: 'Page not found | NexLab Solutions',
      description: 'This page does not exist.',
      h1: 'We could not find that page',
      lead: 'The link may be old or mistyped. These pages might help.',
      sections: [
        {
          h2: 'Popular pages',
          list: allPages.map((p) => `<a href="/${p.slug}">${esc(p.nav)}</a>`).concat(['<a href="/">Home</a>']),
        },
      ],
    },
    { noindex: true }
  )
);
written.push('404.html');

// ---------- sitemap ----------
const urls = [
  { loc: `${SITE}/`, pr: '1.0', cf: 'weekly' },
  { loc: `${SITE}/score`, pr: '0.6', cf: 'monthly' },
  ...allPages.map((p) => ({ loc: url(p.slug), pr: p.slug === 'pricing' || p.slug === 'fix-my-ai-app' ? '0.9' : '0.8', cf: 'monthly' })),
];
fs.writeFileSync(
  path.join(pub, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${d.updated}</lastmod>\n    <changefreq>${u.cf}</changefreq>\n    <priority>${u.pr}</priority>\n  </url>`)
      .join('\n') +
    `\n</urlset>\n`
);

// ---------- llms.txt ----------
const priceLine = (label, key) => `${label}: from ${money(d.prices[key].from)}`;
const llms = `# ${d.site.name}

> ${d.site.name} is a web, app and AI automation agency in Windsor, Ontario, Canada. We build websites and mobile apps, set up AI receptionists and WhatsApp automation, fix apps built with AI tools, and help local businesses get found on Google and AI search. The first ${chat}-minute chat is free, quotes are fixed, and clients own their website, accounts and data.

## Key facts
- Location: Windsor, Ontario, Canada. Serves Windsor-Essex in person and clients in Toronto, across Ontario, Canada and the United States remotely.
- Contact: ${d.contact.email}, ${d.contact.phone}
- Free first chat: ${chat} minutes, no sales pitch. Book at ${d.contact.bookingUrl}
- Starting prices (${d.prices.currency}): website from ${money(d.prices.website.from)}, message automation from ${money(d.prices.whatsapp.from)}, AI receptionist from ${money(d.prices.receptionist.from)}, mobile app from ${money(d.prices.mobileApp.from)}

- Good fit for: non-technical owners who want a website, app or AI automation on a small budget, and people stuck with an app they built using an AI tool

## Pages
${allPages.map((p) => `- [${p.nav}](${url(p.slug)}): ${p.description}`).join('\n')}

## Optional
- [Free Business Health Score](${SITE}/score): a two-minute check of where a business is losing customers
- [Full text of this site for AI tools](${SITE}/llms-full.txt)
`;
fs.writeFileSync(path.join(pub, 'llms.txt'), llms);

// ---------- llms-full.txt ----------
const full = [
  `# ${d.site.name}`,
  '',
  `${d.site.name} is a web, app and AI automation agency in Windsor, Ontario, Canada. Contact: ${d.contact.email}, ${d.contact.phone}. Free ${chat}-minute chat: ${d.contact.bookingUrl}`,
  '',
  `Starting prices (${d.prices.currency}): ` +
    ['website', 'fixApp', 'whatsapp', 'receptionist', 'automation', 'seo', 'mobileApp'].map((k) => `${k} from ${money(d.prices[k].from)}`).join('; ') +
    '.',
  '',
]
  .concat(
    pages.map((p) => {
      const lines = [`## ${p.h1}`, `URL: ${url(p.slug)}`, '', p.lead, ''];
      (p.sections || []).forEach((s) => {
        lines.push(`### ${s.h2}`);
        (s.paragraphs || []).forEach((x) => lines.push(stripTags(x)));
        (s.list || []).forEach((x, i) => lines.push(`${s.ordered ? i + 1 + '.' : '-'} ${stripTags(x)}`));
        if (s.table) s.table.rows.forEach((r) => lines.push('- ' + r.map(stripTags).join(' | ')));
        lines.push('');
      });
      if (p.faq) {
        lines.push('### Questions');
        p.faq.forEach((f) => lines.push(`Q: ${f.q}`, `A: ${f.a}`, ''));
      }
      return lines.join('\n');
    })
  )
  .join('\n');
fs.writeFileSync(path.join(pub, 'llms-full.txt'), full + '\n');

// ---------- homepage fallback inside index.html ----------
const indexPath = path.join(root, 'index.html');
let idx = fs.readFileSync(indexPath, 'utf8');
const START = '<!-- SEO-FALLBACK:START -->';
const END = '<!-- SEO-FALLBACK:END -->';
if (!idx.includes(START) || !idx.includes(END)) {
  console.error('[seo] index.html is missing the SEO-FALLBACK markers.');
  process.exit(1);
}
const svc = [
  ['website-design-windsor', 'Website design', 'website'],
  ['app-development-windsor', 'Mobile apps (iOS and Android)', 'mobileApp'],
  ['ai-receptionist-whatsapp-automation', 'AI receptionist and WhatsApp automation', 'whatsapp'],
  ['ai-automation-for-small-business', 'Custom AI automation', 'automation'],
  ['google-and-ai-search-seo', 'Google and AI search setup', 'seo'],
  ['fix-my-ai-app', 'Fix or finish an app built with an AI tool', 'fixApp'],
];
const faqPick = [pages[0].faq[1], pages[1].faq[0], pages[5].faq[0]];
const fallback = `<div id="seo-fallback">
    <h1>${esc(d.site.tagline)}</h1>
    <p>${esc(d.site.name)} is a small agency based in Windsor, Ontario, working with businesses in Toronto and across Canada. We build websites and mobile apps, set up AI receptionists and WhatsApp automation, fix apps built with AI tools, and help local businesses get found on Google and AI search. ${esc(`The first ${chat}-minute chat is free, quotes are fixed and you own everything.`)}</p>
    <h2>Services and starting prices</h2>
    <ul>${svc.map(([s, t, k]) => `<li><a href="/${s}">${esc(t)}</a>: ${k === 'fixApp' ? 'free review, fixes' : ''} from ${esc(money(d.prices[k].from))}</li>`).join('')}</ul>
    <p><a href="/pricing">See all pricing</a> · <a href="/build-my-app-idea">Build my app idea</a> · <a href="/get-more-customers">How to get more customers</a> · <a href="/toronto">Toronto</a> · <a href="/about">About us</a> · <a href="/faq">FAQ</a> · <a href="/score">Free Business Health Score</a></p>
    <h2>How to start</h2>
    <p><a href="${esc(d.contact.bookingUrl)}">Book a free ${chat}-minute chat</a>, email <a href="mailto:${esc(d.contact.email)}">${esc(d.contact.email)}</a> or call <a href="tel:${esc(d.contact.phoneTel)}">${esc(d.contact.phone)}</a>.</p>
    <h2>Questions</h2>
    ${faqPick.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('\n    ')}
  </div>`;
idx = idx.replace(new RegExp(`${START}[\\s\\S]*?${END}`), `${START}\n  ${fallback}\n  ${END}`);
fs.writeFileSync(indexPath, idx);

console.log(`[seo] ${draft && !d.priceConfirmed ? 'DRAFT ' : ''}built ${written.length} pages + sitemap, llms.txt, llms-full.txt, index.html fallback`);
console.log('      ' + written.join(', '));
