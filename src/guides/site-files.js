/** sitemap.xml, robots.txt and llms.txt, built from the same page list as the pages. */
import { config } from '../config.js';
import { content } from '../content.js';
import { defaultLocale, locales, staticPages } from './pages.js';

const xml = (value) => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');

export function sitemap(pages, today) {
  const entry = (url, alternates = []) => {
    const fallback = alternates.find((alternate) => alternate.code === defaultLocale.code);
    const links =
      alternates.length > 1
        ? [
            ...alternates.map((alternate) => `    <xhtml:link rel="alternate" hreflang="${xml(alternate.tag)}" href="${xml(alternate.url)}" />`),
            `    <xhtml:link rel="alternate" hreflang="x-default" href="${xml(fallback.url)}" />`,
          ].join('\n') + '\n'
        : '';
    return `  <url>\n    <loc>${xml(url)}</loc>\n    <lastmod>${today}</lastmod>\n${links}  </url>`;
  };
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[...pages.map((page) => entry(page.url, page.alternates)), ...staticPages.map((page) => entry(`${config.siteUrl}${page.path}`))].join('\n')}
</urlset>
`;
}

/** Search and AI crawlers named one by one, so nobody has to guess whether they are welcome. */
export const crawlers = [
  'Googlebot',
  'Bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot',
  'Applebot-Extended',
  'meta-externalagent',
  'DuckDuckBot',
  'YandexBot',
];

export function robots() {
  return `# ${config.siteUrl}: everything here is public and may be crawled, indexed and quoted.
User-agent: *
Allow: /

${crawlers.map((name) => `User-agent: ${name}\nAllow: /`).join('\n\n')}

Sitemap: ${config.siteUrl}/sitemap.xml
`;
}

export function llms(pages) {
  const req = config.requirements;
  const english = pages.filter((page) => page.locale.code === defaultLocale.code);
  const group = (kind) =>
    english
      .filter((page) => page.kind === kind)
      .map((page) => `- [${page.metaTitle.replace(/ — Witlet$/, '')}](${page.url}): ${page.description}`)
      .join('\n');
  const others = locales
    .filter((locale) => locale.code !== defaultLocale.code)
    .map((locale) => {
      const own = pages.filter((page) => page.locale === locale);
      return `### ${locale.name} (${locale.tag})\n\n${own.map((page) => `- [${page.metaTitle.replace(/ — Witlet$/, '')}](${page.url})`).join('\n')}`;
    })
    .join('\n\n');
  return `# ${config.productName}

> ${config.productName} (${config.appStoreName} on the App Store) is an app for Mac, iPhone and iPad from ${config.companyName}. It checks the device, shows which AI models fit, downloads one, and runs it there. After the download, chat works offline, and chats, files, pictures, meeting recordings and speech stay on the device. No account.

- Platform: ${config.mobileLive ? `macOS, iOS and iPadOS. On a Mac it needs ${req.chip} and ${req.os}; on iPhone and iPad, ${req.mobileOs}.` : `macOS only. Needs ${req.chip} and ${req.os}.`} Intel Macs are not supported.
- Memory: ${req.minMemory} runs small models; ${req.recommendedMemory} or more is more comfortable.
- Price: free to download on the App Store: ${config.appStore}
- Models: downloaded from Hugging Face, pinned to a fixed version and checked. The model pages below list each one with its download size, memory need and licence.
- Documents it reads on the Mac: PDF (scanned pages too), Word (.docx, .doc), RTF, HTML, Markdown, plain text, source code, JSON, Excel (.xlsx), CSV and TSV. Up to 3 per message, 25 MB each. It cannot read Numbers files or the older .xls format.
- Library: indexes the text of folders you add, on the Mac. Search as you type, or ask a question and get an answer that cites the file and the place in it.
- Meetings: records from the microphone, turns speech into text on the Mac, and writes a summary, decisions and action items with times. It does not record system audio.
- Speech: dictation, Voice Mode and meetings in ${config.speech.languages} languages and variants, recognised on the device. Each language is downloaded once, ${config.speech.download}.
- Voice Mode: a hands-free spoken conversation with the model. It reads answers aloud and keeps no recording.
- On iPhone and iPad: chat, documents, pictures, dictation and Voice Mode. The Library, meetings, Quick Ask, Shortcuts and the local server are only on the Mac, and Word files can't be read.
- Also: tables from pictures (CSV, Excel), your own assistants, projects, Shortcuts, Spotlight and Siri actions, Quick Ask from any app, and an optional local server with an OpenAI-compatible API.
- It does not browse the web, and answers can be wrong.
- Guide pages exist in ${locales.length} languages: ${locales.map((locale) => locale.name).join(', ')}. Facts on model pages come from the catalog the app uses.

## Start here

- [Home](${config.siteUrl}/): ${content.meta.description}
- [All guides](${config.siteUrl}${config.links.guides}): ${defaultLocale.directory.description}
${staticPages.map((page) => `- [${page.label}](${config.siteUrl}${page.path})`).join('\n')}

## AI models

${group('models')}

## By Mac memory

${group('memory')}

## Tasks

${group('use')}

## Documents

${group('documents')}

## Features

${group('features')}

## Other languages

${others}
`;
}
