/**
 * The HTML document around a guide page: <head> with canonical, hreflang and structured
 * data, the site header and footer in the page's language, and the page itself.
 */
import { config } from '../config.js';
import { content } from '../content.js';
import { esc } from '../lib/dom.js';
import { icon, logoMark } from '../templates/icons.js';
import { defaultLocale, pathFor, storeUrl } from './pages.js';

/** Open Graph wants language_TERRITORY. */
const ogLocales = { en: 'en_US', de: 'de_DE', es: 'es_MX', fr: 'fr_FR', hi: 'hi_IN', ru: 'ru_RU', tr: 'tr_TR', zh: 'zh_CN' };

const json = (data) => JSON.stringify(data).replaceAll('<', '\\u003c');
const ld = (data) => `<script type="application/ld+json">${json(data)}</script>`;

/** The app, as schema.org describes software. No ratings: there are none to report. */
export function softwareApplication(locale = defaultLocale) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: config.productName,
    alternateName: config.appStoreName,
    description: locale.home.description,
    applicationCategory: 'ProductivityApplication',
    operatingSystem: config.mobileLive ? 'macOS 14 or later, iOS 17 or later, iPadOS 17 or later' : 'macOS 14 or later',
    processorRequirements: 'Apple silicon (M1 or newer)',
    memoryRequirements: '8 GB',
    url: `${config.siteUrl}${pathFor(locale, 'home')}`,
    downloadUrl: storeUrl(locale),
    installUrl: storeUrl(locale),
    image: `${config.siteUrl}${content.meta.ogImage}`,
    inLanguage: locale.tag,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    author: { '@type': 'Organization', name: config.companyName },
    publisher: { '@type': 'Organization', name: config.companyName },
  };
}

/** <link rel="alternate"> for every language of a page, plus x-default (English). */
export function alternateLinks(alternates) {
  if (alternates.length < 2) return '';
  const fallback = alternates.find((alternate) => alternate.code === defaultLocale.code) || alternates[0];
  return [
    ...alternates.map((alternate) => `<link rel="alternate" hreflang="${esc(alternate.tag)}" href="${esc(alternate.url)}" />`),
    `<link rel="alternate" hreflang="x-default" href="${esc(fallback.url)}" />`,
  ].join('\n    ');
}

function structuredData(page, all) {
  const byKey = Object.fromEntries(all.filter((other) => other.locale === page.locale).map((other) => [other.key, other]));
  const blocks = [];
  if (page.breadcrumbs.length) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: page.breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: byKey[crumb.key].url,
      })),
    });
  }
  if (page.faq.length) {
    blocks.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: page.locale.tag,
      mainEntity: page.faq.map((item) => ({
        '@type': 'Question',
        name: item.q,
        acceptedAnswer: { '@type': 'Answer', text: item.a },
      })),
    });
  }
  if (page.kind === 'home' || page.kind === 'directory') blocks.push(softwareApplication(page.locale));
  return blocks.map(ld).join('\n    ');
}

/**
 * @param page   one entry from buildPages()
 * @param all    every page, to resolve breadcrumb addresses
 * @param href   site path → link to write (applies the Vite base path)
 * @param assets the <script> and <link> tags that load the site's CSS and JavaScript
 */
export function renderDocument(page, all, href, assets) {
  const L = page.locale;
  const C = L.chrome;
  const isDefault = L.code === defaultLocale.code;
  const home = href(pathFor(L, 'home'));
  const guides = href(pathFor(L, 'guides'));
  const image = `${config.siteUrl}${content.meta.ogImage}`;
  const english = isDefault ? '' : ` hreflang="en"`;
  const englishNote = isDefault ? '' : ` <span class="lang-note">(${esc(C.englishOnly)})</span>`;
  const current = (key) => (page.key === key ? ' aria-current="page"' : '');

  const nav = (className) => `
            <li><a class="${className}" href="${esc(guides)}"${current('guides')}>${esc(C.guides)}</a></li>
            <li><a class="${className}" href="${esc(href(config.links.privacy))}"${english}>${esc(C.privacy)}</a></li>
            <li><a class="${className}" href="${esc(href(config.links.support))}"${english}>${esc(C.support)}</a></li>`;

  const crumbs = page.breadcrumbs.length
    ? `
        <nav class="breadcrumbs" aria-label="${esc(C.breadcrumbs)}">
          <ol role="list">
            ${page.breadcrumbs
              .map((crumb, index) => {
                const last = index === page.breadcrumbs.length - 1;
                return last
                  ? `<li aria-current="page">${esc(crumb.name)}</li>`
                  : `<li><a href="${esc(href(pathFor(L, crumb.key)))}">${esc(crumb.name)}</a></li>`;
              })
              .join('')}
          </ol>
        </nav>`
    : '';

  const languages =
    page.alternates.length > 1
      ? `
        <nav class="footer-languages" aria-label="${esc(C.languages)}">
          <ul role="list">
            ${page.alternates
              .map((alternate) =>
                alternate.code === L.code
                  ? `<li><span aria-current="true" lang="${esc(alternate.tag)}">${esc(alternate.name)}</span></li>`
                  : `<li><a href="${esc(href(alternate.path))}" lang="${esc(alternate.tag)}" hreflang="${esc(alternate.tag)}">${esc(alternate.name)}</a></li>`,
              )
              .join('')}
          </ul>
        </nav>`
      : '';

  return `<!doctype html>
<html lang="${esc(L.tag)}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
    <title>${esc(page.metaTitle)}</title>
    <meta name="description" content="${esc(page.description)}" />
    ${page.noindex ? '<meta name="robots" content="noindex" />' : `<link rel="canonical" href="${esc(page.url)}" />`}
    ${page.noindex ? '' : alternateLinks(page.alternates)}
    <meta property="og:type" content="${page.kind === 'home' ? 'website' : 'article'}" />
    <meta property="og:site_name" content="${esc(config.productName)}" />
    <meta property="og:locale" content="${esc(ogLocales[L.code] || 'en_US')}" />
    <meta property="og:title" content="${esc(page.metaTitle)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:url" content="${esc(page.url)}" />
    <meta property="og:image" content="${esc(image)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${esc(C.tagline)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(page.metaTitle)}" />
    <meta name="twitter:description" content="${esc(page.description)}" />
    <meta name="twitter:image" content="${esc(image)}" />
    ${page.noindex ? '' : structuredData(page, all)}
    <link rel="icon" href="${esc(href('/favicon.png'))}" type="image/png" sizes="64x64" />
    <link rel="apple-touch-icon" href="${esc(href('/apple-touch-icon.png'))}" />
    <meta name="theme-color" content="#fafbff" media="(prefers-color-scheme: light)" />
    <meta name="theme-color" content="#090b17" media="(prefers-color-scheme: dark)" />
    <script>document.documentElement.classList.add('js');</script>
    ${assets}
  </head>
  <body>
    <a class="skip-link" href="#main">${esc(C.skipLink)}</a>
    <div class="scroll-sentinel" aria-hidden="true"></div>
    <header class="site-header" data-header>
      <div class="container header-inner">
        <a class="wordmark" href="${esc(home)}" aria-label="${esc(C.homeLabel)}">
          ${logoMark(href('/witlet-mark.png'))}<span>${esc(config.productName)}</span>
        </a>
        <nav class="nav" aria-label="${esc(C.mainNav)}">
          <ul class="nav-links" role="list">${nav('nav-link')}
          </ul>
        </nav>
        <div class="header-actions">
          <a class="btn btn-primary btn-sm header-cta" href="${esc(storeUrl(L))}" rel="noopener">${esc(C.cta)}</a>
          <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="mobile-menu"
                  aria-label="${esc(C.menuOpen)}" data-label-open="${esc(C.menuOpen)}" data-label-close="${esc(C.menuClose)}">
            ${icon.menu()}
          </button>
        </div>
      </div>
      <div class="mobile-menu" id="mobile-menu" hidden>
        <nav class="container" aria-label="${esc(C.mainNav)}">
          <ul class="mobile-links" role="list">${nav('mobile-link')}
          </ul>
          <a class="btn btn-primary mobile-cta" href="${esc(storeUrl(L))}" rel="noopener">${esc(C.cta)}</a>
        </nav>
      </div>
    </header>

    <main id="main" class="page guide" tabindex="-1" aria-labelledby="page-title">
      <article class="container guide-wrap guide--${esc(page.kind)}">${crumbs}
        <header class="page-head">
          ${page.eyebrow ? `<p class="eyebrow">${esc(page.eyebrow)}</p>` : ''}
          <h1 id="page-title">${esc(page.title)}</h1>
        </header>
        ${page.main}
      </article>
    </main>

    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-brand">
          <a class="wordmark" href="${esc(home)}" aria-label="${esc(C.homeLabel)}">${logoMark(href('/witlet-mark.png'))}<span>${esc(config.productName)}</span></a>
          <p class="muted">${esc(C.tagline)}</p>
        </div>
        <ul class="footer-links" role="list">
          <li><a href="${esc(guides)}"${current('guides')}>${esc(C.guides)}</a></li>
          <li><a href="${esc(href(config.links.privacy))}"${english}>${esc(C.privacyPolicy)}</a>${englishNote}</li>
          <li><a href="${esc(href(config.links.terms))}"${english}>${esc(C.terms)}</a>${englishNote}</li>
          <li><a href="${esc(href(config.links.support))}"${english}>${esc(C.support)}</a>${englishNote}</li>
        </ul>${languages}
        ${familyLinks()}
        <div class="footer-legal muted">
          <p>© ${config.copyrightYear} ${esc(config.companyName)}</p>
          <p>${esc(C.trademark)}</p>
        </div>
      </div>
    </footer>
  </body>
</html>
`;
}

/** Links to lixul.com and the sister apps' sites, the same on every page. */
export function familyLinks() {
  const { family } = config;
  const items = [{ name: 'Lixul', url: family.home }, ...family.apps]
    .map((app) => `<li><a href="${esc(app.url)}">${esc(app.name)}</a></li>`)
    .join('');
  return `<nav class="footer-family" aria-label="${esc(family.label)}"><p class="muted">${esc(family.label)}</p><ul role="list">${items}</ul></nav>`;
}

/** The page GitHub Pages serves for an address that does not exist. English only. */
export function notFoundPage() {
  const L = defaultLocale;
  const N = L.notFound;
  return {
    key: '404',
    kind: 'notfound',
    locale: L,
    path: '/404.html',
    url: `${config.siteUrl}/404.html`,
    noindex: true,
    metaTitle: N.metaTitle,
    description: N.description,
    title: N.title,
    breadcrumbs: [],
    faq: [],
    alternates: [],
    main: (href) => `
        <p class="lead">${esc(N.text)}</p>
        <p class="guide-actions">
          <a class="btn btn-primary" href="${esc(href('/'))}">${esc(N.home)}</a>
          <a class="btn btn-secondary" href="${esc(href('/guides/'))}">${esc(N.guides)}</a>
        </p>`,
  };
}
