/**
 * Checks the built site in dist/: every page's title, description, heading, canonical
 * address, links, structured data and language alternates, and the sitemap.
 *
 *   npm run build && node scripts/check-site.mjs
 *
 * Exits with 1 when something is wrong. Warnings (repeated words) do not fail the run:
 * some are correct in their language, so read them.
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { config } from '../src/config.js';
import { buildPages, locales } from '../src/guides/pages.js';

const dist = 'dist';
const site = config.siteUrl;
const problems = [];
const warnings = [];
const fail = (file, message) => problems.push(`${file}: ${message}`);

const walk = (dir) =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

const decode = (text) =>
  text.replaceAll('&quot;', '"').replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
const strip = (html) => decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const attr = (tag, name) => (tag.match(new RegExp(`\\s${name}="([^"]*)"`)) || [])[1];

/** dist path for a site address: "/de/guides/" → dist/de/guides/index.html */
const fileFor = (path) => {
  const clean = decodeURI(path.split('#')[0].split('?')[0]);
  return join(dist, clean.endsWith('/') ? `${clean}index.html` : clean);
};

/** Search-engine ownership files (Google's google<id>.html) are not pages. */
const isVerification = (file) => /(^|\/)google[0-9a-f]+\.html$/.test(file);
const files = walk(dist).filter((file) => file.endsWith('.html') && !isVerification(file));
const pages = {};

for (const file of files) {
  const name = relative(dist, file);
  const html = readFileSync(file, 'utf8');
  const head = html.slice(0, html.indexOf('</head>'));
  const title = decode((head.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
  const description = decode(attr((head.match(/<meta name="description"[^>]*>/) || [''])[0], 'content') || '');
  const canonical = attr((head.match(/<link rel="canonical"[^>]*>/) || [''])[0], 'href');
  const noindex = /<meta name="robots" content="noindex"/.test(head);
  const h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) => strip(match[1]));
  const lang = attr((html.match(/<html[^>]*>/) || [''])[0], 'lang');
  const alternates = [...head.matchAll(/<link rel="alternate"[^>]*>/g)].map((match) => ({ tag: attr(match[0], 'hreflang'), url: attr(match[0], 'href') }));
  pages[name] = { title, description, canonical, h1, lang, alternates, noindex };

  if (!title) fail(name, 'no <title>');
  if (title.length > 65) fail(name, `title is ${title.length} characters: ${title}`);
  if (!description) fail(name, 'no meta description');
  if (description.length > 160) fail(name, `description is ${description.length} characters`);
  if (h1.length !== 1) fail(name, `${h1.length} <h1> elements`);
  if (!lang) fail(name, 'no lang on <html>');
  if (!noindex) {
    if (!canonical) fail(name, 'no canonical');
    else {
      const expected = `${site}/${name.replace(/(^|\/)index\.html$/, '$1')}`;
      if (canonical !== expected) fail(name, `canonical ${canonical} should be ${expected}`);
    }
  }

  const text = strip(html);
  for (const leftover of text.match(/\{\w+\}|\bundefined\b|\[object Object\]|\bNaN\b|<!--\s*render:/g) || []) fail(name, `unfilled placeholder "${leftover}"`);
  if (/<!--\s*render:/.test(html)) fail(name, 'unrendered marker');
  // Repeated words, looked for inside one piece of text at a time (not across two links).
  for (const piece of html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, '').split(/<[^>]+>/)) {
    for (const match of decode(piece).matchAll(/(?<![\p{L}\p{N}])([\p{L}]{2,})\s+\1(?![\p{L}\p{N}])/giu)) warnings.push(`${name}: repeated word "${match[0]}"`);
  }

  // Internal links must lead to a file, and addresses of folders end with a slash.
  for (const match of html.matchAll(/<a\s[^>]*href="([^"]+)"/g)) {
    const href = decode(match[1]);
    if (/^(https?:|mailto:|#)/.test(href)) continue;
    if (!href.startsWith('/')) fail(name, `relative link ${href}`);
    else if (!existsSync(fileFor(href))) fail(name, `broken link ${href}`);
    else if (!/\.[a-z0-9]+$/.test(href.split('#')[0]) && !href.split('#')[0].endsWith('/')) fail(name, `link without trailing slash ${href}`);
  }
  for (const match of html.matchAll(/<(?:img|script|link)\s[^>]*(?:src|href)="(\/[^"]+)"/g)) {
    if (!existsSync(fileFor(match[1]))) fail(name, `missing file ${match[1]}`);
  }

  // Structured data must parse and be complete.
  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data;
    try {
      data = JSON.parse(match[1]);
    } catch (error) {
      fail(name, `structured data does not parse: ${error.message}`);
      continue;
    }
    if (data['@context'] !== 'https://schema.org' || !data['@type']) fail(name, 'structured data without @context or @type');
    if (data['@type'] === 'FAQPage') {
      if (!data.mainEntity?.length) fail(name, 'FAQPage without questions');
      for (const item of data.mainEntity || []) {
        if (!item.name || !item.acceptedAnswer?.text) fail(name, 'FAQ item without question or answer');
        if (!text.includes(item.name.replace(/\s+/g, ' '))) fail(name, `FAQ question not on the page: ${item.name}`);
      }
    }
    if (data['@type'] === 'BreadcrumbList') {
      data.itemListElement.forEach((item, index) => {
        if (item.position !== index + 1 || !item.name || !item.item?.startsWith(site)) fail(name, 'bad breadcrumb item');
        else if (!existsSync(fileFor(item.item.slice(site.length)))) fail(name, `breadcrumb to a missing page ${item.item}`);
      });
    }
    if (data['@type'] === 'SoftwareApplication') {
      if (data.aggregateRating || data.review) fail(name, 'structured data claims ratings or reviews');
      if (!data.name || !data.operatingSystem || !data.offers) fail(name, 'SoftwareApplication is incomplete');
    }
  }
}

// hreflang: every alternate exists, names this page back, and x-default is there.
for (const [name, page] of Object.entries(pages)) {
  if (!page.alternates.length) continue;
  if (!page.alternates.some((alternate) => alternate.tag === 'x-default')) fail(name, 'no x-default alternate');
  if (!page.alternates.some((alternate) => alternate.url === page.canonical)) fail(name, 'alternates do not include the page itself');
  const own = page.alternates.find((alternate) => alternate.url === page.canonical && alternate.tag !== 'x-default');
  if (own && own.tag !== page.lang) fail(name, `hreflang ${own.tag} but lang ${page.lang}`);
  for (const alternate of page.alternates) {
    const target = relative(dist, fileFor(alternate.url.slice(site.length)));
    if (!pages[target]) fail(name, `alternate ${alternate.url} is not a page`);
    else if (!pages[target].alternates.some((back) => back.url === page.canonical)) fail(name, `alternate ${alternate.url} does not link back`);
  }
}

// No two pages share a title, a description or a heading.
for (const field of ['title', 'description', 'h1']) {
  const seen = {};
  for (const [name, page] of Object.entries(pages)) {
    const value = String(page[field]);
    if (value) (seen[value] ||= []).push(name);
  }
  for (const [value, names] of Object.entries(seen)) {
    if (names.length > 1) fail(names.join(', '), `same ${field}: ${value.slice(0, 80)}`);
  }
}

// Within one language, no two guides share a name.
const built = buildPages();
for (const locale of locales) {
  const seen = {};
  for (const page of built.filter((page) => page.locale === locale)) (seen[page.label] ||= []).push(page.key);
  for (const [label, keys] of Object.entries(seen)) {
    if (keys.length > 1) fail(locale.code, `guides share the name "${label}": ${keys.join(', ')}`);
  }
}

// Sitemap: every address is a page, and every indexable page is listed.
const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
for (const url of listed) {
  if (!url.startsWith(site) || !existsSync(fileFor(url.slice(site.length)))) fail('sitemap.xml', `${url} is not a page`);
}
for (const [name, page] of Object.entries(pages)) {
  if (!page.noindex && !listed.includes(page.canonical)) fail('sitemap.xml', `${name} is not listed`);
}
if (new Set(listed).size !== listed.length) fail('sitemap.xml', 'an address is listed twice');
const sitemapAlternates = (sitemap.match(/<xhtml:link /g) || []).length;

for (const file of ['robots.txt', 'llms.txt', 'og-image.png', '404.html', `${config.indexNowKey}.txt`, 'catalog/v1.json']) {
  if (!existsSync(join(dist, file))) fail(file, 'missing from dist');
}
const llms = readFileSync(join(dist, 'llms.txt'), 'utf8');
for (const url of listed) if (!llms.includes(`(${url})`)) fail('llms.txt', `${url} is not linked`);

console.log(`${files.length} pages, ${listed.length} sitemap addresses, ${sitemapAlternates} sitemap alternates, ${locales.length} languages.`);
if (warnings.length) console.log(`\n${warnings.length} to read:\n${[...new Set(warnings)].join('\n')}`);
if (problems.length) {
  console.error(`\n${problems.length} problems:\n${problems.join('\n')}`);
  process.exit(1);
}
console.log('\nNo problems found.');
