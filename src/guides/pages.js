/**
 * Builds every guide page, in every language, from facts.js and the locale files.
 * Used at build time by vite.config.js (see guidesPlugin) and by scripts/check-site.mjs.
 * Each page is plain data: path, words for <head>, breadcrumbs, FAQ and the HTML of <main>.
 */
import { config } from '../config.js';
import { esc } from '../lib/dom.js';
import { catalogChecked, features, formats, jobs, limits, memories, models } from './facts.js';
import { locales } from './locales/index.js';

export { locales };
export const defaultLocale = locales[0];

const fill = (text, values = {}) =>
  text.replace(/\{(\w+)\}/g, (slot, key) => {
    if (!(key in values)) throw new Error(`No value for ${slot} in "${text}"`);
    return String(values[key]);
  });

/** "/models/qwen3-8b/" in English, "/de/models/qwen3-8b/" in German. */
export const pathFor = (locale, key) => {
  const prefix = locale.code === defaultLocale.code ? '' : `/${locale.code}`;
  return key === 'home' ? `${prefix}/` : `${prefix}/${key}/`;
};

export const storeUrl = (locale) =>
  locale.store ? config.appStore.replace('apps.apple.com/', `apps.apple.com/${locale.store}/`) : config.appStore;

function formatters(locale) {
  const one = new Intl.NumberFormat(locale.tag, { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false });
  const whole = new Intl.NumberFormat(locale.tag, { maximumFractionDigits: 0, useGrouping: false });
  const loose = new Intl.NumberFormat(locale.tag, { maximumFractionDigits: 2, useGrouping: false });
  const grouped = new Intl.NumberFormat(locale.tag, { maximumFractionDigits: 0 });
  const list = new Intl.ListFormat(locale.tag, { style: 'long', type: 'conjunction' });
  const date = new Intl.DateTimeFormat(locale.tag, { dateStyle: 'long', timeZone: 'UTC' });
  const { units } = locale;
  return {
    /** Like GBFormat.measured in the Mac app: "288 MB", "4.6 GB". */
    bytes: (bytes) =>
      bytes < 1e9 ? fill(units.mb, { n: whole.format(bytes / 1e6) }) : fill(units.gb, { n: one.format(bytes / 1e9) }),
    gb: (n) => fill(units.gb, { n: loose.format(n) }),
    billion: (n) => fill(units.billion, { n: loose.format(n) }),
    tokens: (n) => fill(units.tokens, { n: grouped.format(n) }),
    bits: (n) => fill(units.bits, { n }),
    list: (items) => list.format(items),
    date: (iso) => date.format(new Date(`${iso}T00:00:00Z`)),
  };
}

/* ---------- Small pieces of markup ---------- */

const link = (href, text, attrs = '') => `<a href="${esc(href)}"${attrs}>${esc(text)}</a>`;
const external = (href, text) => link(href, text, ' rel="noopener"');

const factsTable = (rows) => `
  <table class="facts">
    <tbody>
      ${rows.map(([label, value]) => `<tr><th scope="row">${esc(label)}</th><td>${value}</td></tr>`).join('\n      ')}
    </tbody>
  </table>`;

const dataTable = (columns, rows) => `
  <div class="table-scroll">
    <table class="grid">
      <thead><tr>${columns.map((column) => `<th scope="col">${esc(column)}</th>`).join('')}</tr></thead>
      <tbody>
        ${rows.map((cells) => `<tr>${cells.map((cell, i) => (i === 0 ? `<th scope="row">${cell}</th>` : `<td>${cell}</td>`)).join('')}</tr>`).join('\n        ')}
      </tbody>
    </table>
  </div>`;

const stepsList = (steps) => `<ol class="steps">${steps.map((step) => `<li>${esc(step)}</li>`).join('')}</ol>`;

const faqList = (faq) => `
  <div class="guide-faq">
    ${faq.map((item) => `<div class="guide-faq-item"><h3>${esc(item.q)}</h3><p>${esc(item.a)}</p></div>`).join('\n    ')}
  </div>`;

const fitBadge = (locale, rating) => `<span class="fit fit--${rating}">${esc(locale.fit[rating])}</span>`;

/* ---------- Pages ---------- */

function build(locale, href) {
  const L = locale;
  const fmt = formatters(L);
  const to = (key) => href(pathFor(L, key));
  const pages = [];
  const labels = {};

  const add = (page) => {
    labels[page.key] = page.label;
    pages.push({ ...page, locale: L, path: pathFor(L, page.key) });
  };

  const section = (title, html) => `<section class="guide-section"><h2>${esc(title)}</h2>${html}</section>`;
  const checked = `<p class="guide-checked">${esc(fill(L.chrome.checked, { date: fmt.date(catalogChecked) }))}</p>`;

  /* Models */
  for (const model of models) {
    const M = L.model;
    const size = fmt.bytes(model.bytes);
    const memory = fmt.bytes(model.running);
    const values = { name: model.name, size, memory };
    const firstGood = Object.entries(model.fit).find(([, rating]) => rating === 'excellent' || rating === 'good');
    const parameters = model.activeParameters
      ? fill(M.parametersActive, { total: fmt.billion(model.parameters), active: fmt.billion(model.activeParameters) })
      : fmt.billion(model.parameters);
    const licence = `${external(model.licence.url, model.licence.name)}${model.licence.accept ? `. ${esc(M.licenceAccept)}` : ''}`;
    const picks = model.picks.length
      ? esc(fill(M.picksValue, { sizes: fmt.list([...new Set(model.picks.map((pick) => pick.memory))].map((n) => fmt.gb(n))) }))
      : esc(M.picksNone);
    const rows = [
      [M.rows.model, esc(model.name)],
      [M.rows.type, esc(model.vision ? M.typeVision : M.typeText)],
      [M.rows.size, esc(size)],
      [M.rows.memory, esc(fill(M.memoryValue, { memory }))],
      [M.rows.parameters, esc(parameters)],
      [M.rows.bits, esc(fmt.bits(model.bits))],
      [M.rows.context, esc(fmt.tokens(model.contextLength))],
      [M.rows.licence, licence],
      [M.rows.source, `${esc(M.sourceValue)}: ${external(model.repoUrl, model.repo)}`],
      [M.rows.picks, picks],
    ];
    const fitRows = memories.map((mac) => [
      link(to(`mac/${mac.slug}`), fill(M.fitRow, { n: mac.memory })),
      fitBadge(L, model.fit[mac.memory]),
    ]);
    const faq = [
      { q: fill(M.faq.memoryQ, values), a: fill(M.faq.memoryA, { memory, n: firstGood[0] }) },
      { q: fill(M.faq.sizeQ, values), a: fill(M.faq.sizeA, { size }) },
      { q: fill(M.faq.picturesQ, values), a: model.vision ? M.faq.picturesYes : M.faq.picturesNo },
      { q: fill(M.faq.offlineQ, values), a: M.faq.offlineA },
    ];
    add({
      key: `models/${model.slug}`,
      kind: 'models',
      label: model.name,
      listLabel: fill(M.listLabel, values),
      metaTitle: fill(M.metaTitle, values),
      description: fill(M.description, values),
      title: fill(M.title, values),
      intro: `${fill(M.intro, values)}${model.vision ? ` ${M.introVision}` : ''}`,
      body: [
        section(L.chrome.factsTitle, factsTable(rows) + checked),
        section(fill(M.fitTitle, values), `<p>${esc(M.fitIntro)}</p>${dataTable([M.fitColumns.memory, M.fitColumns.fit], fitRows)}`),
        section(fill(M.howTitle, values), stepsList(M.steps.map((step) => fill(step, values)))),
      ],
      faq,
      related: [...memories.filter((mac) => model.picks.some((pick) => pick.memory === mac.memory)).map((mac) => `mac/${mac.slug}`),
        model.vision ? 'features/pictures' : 'documents/pdf', 'features/offline'],
    });
  }

  /* Mac memory sizes */
  for (const mac of memories) {
    const M = L.memory;
    const values = { n: mac.memory };
    const reserved = fmt.gb(mac.os + mac.apps);
    const [a, b, c] = mac.picks.map((pick) => pick.model.name);
    const modelLink = (model) => link(to(`models/${model.slug}`), model.name);
    const rows = [
      [M.rows.memory, esc(fmt.gb(mac.memory))],
      [M.rows.reserved, esc(fill(M.about, { value: reserved }))],
      [M.rows.limit, esc(fill(M.about, { value: fmt.bytes(mac.limit) }))],
      [M.rows.picks, mac.picks.map((pick) => modelLink(pick.model)).join(', ')],
    ];
    const pickRows = mac.picks.map((pick) => [
      esc(L.style[pick.option]),
      modelLink(pick.model),
      esc(fmt.bytes(pick.model.bytes)),
      esc(fmt.bytes(pick.model.running)),
      fitBadge(L, pick.model.fit[mac.memory]),
    ]);
    const allRows = models.map((model) => [
      modelLink(model),
      esc(model.vision ? L.model.typeVision : L.model.typeText),
      esc(fmt.bytes(model.bytes)),
      fitBadge(L, model.fit[mac.memory]),
    ]);
    const P = M.picksColumns;
    const A = M.allColumns;
    add({
      key: `mac/${mac.slug}`,
      kind: 'memory',
      label: fill(M.listLabel, values),
      metaTitle: fill(M.metaTitle, values),
      description: fill(M.description, values),
      title: fill(M.title, values),
      intro: fill(M.intro, { ...values, reserved }),
      body: [
        section(L.chrome.factsTitle, factsTable(rows) + checked),
        section(M.picksTitle, dataTable([P.option, P.model, P.size, P.memory, P.fit], pickRows)),
        section(fill(M.allTitle, values), `<p>${esc(M.allIntro)}</p>${dataTable([A.model, A.type, A.size, A.fit], allRows)}`),
        section(L.chrome.howTitle, stepsList(M.steps)),
      ],
      faq: [
        { q: fill(M.faq.pickQ, values), a: fill(M.faq.pickA, { a, b, c }) },
        { q: M.faq.otherQ, a: M.faq.otherA },
        { q: fill(M.faq.freezeQ, values), a: M.faq.freezeA },
        { q: M.faq.macsQ, a: M.faq.macsA },
      ],
      related: [...mac.picks.map((pick) => `models/${pick.model.slug}`), ...memories.filter((other) => other !== mac).map((other) => `mac/${other.slug}`)],
    });
  }

  /* The six built-in assistants */
  for (const job of jobs) {
    const U = L.use;
    const item = U.items[job];
    const rows = [
      [U.rows.assistant, esc(item.label)],
      [U.rows.purpose, esc(item.purpose)],
      [U.rows.behaviour, esc(item.behaviour)],
      [U.rows.models, esc(U.modelsValue)],
      [U.rows.limits, esc(item.limits)],
    ];
    add({
      key: `use/${job}`,
      kind: 'use',
      label: item.label,
      metaTitle: item.metaTitle,
      description: item.description,
      title: item.title,
      intro: item.intro,
      body: [
        section(L.chrome.factsTitle, factsTable(rows)),
        section(L.chrome.howTitle, stepsList(U.steps.map((step) => fill(step, { label: item.label }))) + `<p class="guide-note">${esc(L.chrome.wrongNote)}</p>`),
      ],
      faq: item.faq,
      related: [...jobs.filter((other) => other !== job).map((other) => `use/${other}`), 'documents/pdf', 'features/quick-ask'],
    });
  }

  /* Document types */
  for (const format of formats) {
    const D = L.documents;
    const item = D.items[format.slug];
    const rows = [
      [D.rows.files, esc(format.ext.join(', '))],
      [D.rows.perMessage, esc(fill(D.perMessageValue, { count: limits.documentsPerMessage, mb: limits.documentMB }))],
      [D.rows.models, esc(D.modelsValue)],
      [D.rows.read, esc(D.readValue)],
      [D.rows.cites, esc(D.cites[format.cites])],
      [D.rows.kept, esc(D.keptValue)],
      [D.rows.cannot, esc(item.cannot)],
    ];
    add({
      key: `documents/${format.slug}`,
      kind: 'documents',
      label: item.label,
      metaTitle: item.metaTitle,
      description: item.description,
      title: item.title,
      intro: item.intro,
      body: [
        section(L.chrome.factsTitle, factsTable(rows)),
        section(L.chrome.howTitle, stepsList(D.steps) + `<p class="guide-note">${esc(L.chrome.wrongNote)}</p>`),
      ],
      faq: [...item.faq, ...D.commonFaq],
      related: [...formats.filter((other) => other !== format).map((other) => `documents/${other.slug}`), 'use/summarise'],
    });
  }

  /* Features */
  for (const [index, feature] of features.entries()) {
    const item = L.features.items[feature];
    add({
      key: `features/${feature}`,
      kind: 'features',
      label: item.label,
      metaTitle: item.metaTitle,
      description: item.description,
      title: item.title,
      intro: item.intro,
      body: [
        section(L.chrome.factsTitle, factsTable(item.rows.map(([label, value]) => [label, esc(value)]))),
        section(L.chrome.howTitle, stepsList(item.steps)),
      ],
      faq: item.faq,
      // Starts after this feature, so that every feature is linked from some of the others.
      related: [...features.slice(index + 1), ...features.slice(0, index)].map((other) => `features/${other}`),
    });
  }

  /* Related links, FAQ and the download card, now that every label is known. */
  const detail = pages.map((page) => {
    const related = page.related.filter((key) => labels[key]).slice(0, 8);
    return {
      ...page,
      breadcrumbs: [
        { name: L.chrome.home, key: 'home' },
        { name: L.chrome.guides, key: 'guides' },
        { name: page.label, key: page.key },
      ],
      main: `
        <p class="lead">${esc(page.intro)}</p>
        ${page.body.join('\n')}
        ${section(L.chrome.faqTitle, faqList(page.faq))}
        ${getCard(L)}
        <nav class="guide-related" aria-label="${esc(L.chrome.relatedTitle)}">
          <h2>${esc(L.chrome.relatedTitle)}</h2>
          <ul role="list">
            ${related.map((key) => `<li>${link(to(key), labels[key])}</li>`).join('')}
            <li>${link(to('guides'), L.chrome.allGuides)}</li>
          </ul>
        </nav>`,
    };
  });

  /* Directory */
  const groups = ['models', 'memory', 'use', 'documents', 'features'];
  const directory = {
    key: 'guides',
    kind: 'directory',
    locale: L,
    path: pathFor(L, 'guides'),
    label: L.chrome.guides,
    metaTitle: L.directory.metaTitle,
    description: L.directory.description,
    title: L.directory.title,
    breadcrumbs: [
      { name: L.chrome.home, key: 'home' },
      { name: L.chrome.guides, key: 'guides' },
    ],
    faq: [],
    main: `
      <p class="lead">${esc(L.directory.intro)}</p>
      ${groups
        .map((group) => {
          const info = L.directory.sections[group];
          const items = detail.filter((page) => page.kind === group);
          return `
      <section class="guide-section" id="${group}">
        <h2>${esc(info.title)}</h2>
        <p>${esc(info.text)}</p>
        <ul class="guide-list" role="list">
          ${items.map((page) => `<li>${link(href(page.path), page.listLabel || page.label)}</li>`).join('\n          ')}
        </ul>
      </section>`;
        })
        .join('')}
      ${getCard(L)}`,
  };

  /* Landing page. English keeps the animated home page (index.html). */
  const H = L.home;
  const home = {
    key: 'home',
    kind: 'home',
    locale: L,
    path: pathFor(L, 'home'),
    label: L.chrome.home,
    metaTitle: H.metaTitle,
    description: H.description,
    title: H.title,
    eyebrow: H.eyebrow,
    external: L.code === defaultLocale.code,
    breadcrumbs: [],
    faq: [],
    main: `
      <p class="lead">${esc(H.subtitle)}</p>
      <p class="guide-actions">
        <a class="btn btn-primary" href="${esc(storeUrl(L))}" rel="noopener">${esc(L.chrome.storeCta)}</a>
        <a class="btn btn-secondary" href="${esc(to('guides'))}">${esc(H.guidesCta)}</a>
      </p>
      <section class="guide-section">
        <h2>${esc(H.pointsTitle)}</h2>
        <ul class="guide-points" role="list">
          ${H.points.map((point) => `<li class="card"><h3>${esc(point.title)}</h3><p>${esc(point.text)}</p></li>`).join('\n          ')}
        </ul>
      </section>
      <section class="guide-section">
        <h2>${esc(H.needsTitle)}</h2>
        <ul class="guide-needs">${H.needs.map((need) => `<li>${esc(need)}</li>`).join('')}</ul>
      </section>
      <section class="guide-section">
        <h2>${esc(H.guidesTitle)}</h2>
        <p>${esc(H.guidesText)}</p>
        <ul class="guide-list" role="list">
          ${groups.map((group) => `<li>${link(`${to('guides')}#${group}`, L.directory.sections[group].title)}</li>`).join('\n          ')}
        </ul>
      </section>
      ${getCard(L)}
      <p class="guide-note">${esc(H.fullSite)} ${link(href('/'), H.fullSiteCta, ' hreflang="en"')}</p>`,
  };

  return [home, directory, ...detail];
}

function getCard(L) {
  return `
      <aside class="guide-get card">
        <h2>${esc(L.chrome.getTitle)}</h2>
        <p>${esc(L.chrome.getText)}</p>
        <a class="btn btn-primary" href="${esc(storeUrl(L))}" rel="noopener">${esc(L.chrome.storeCta)}</a>
      </aside>`;
}

/**
 * Every page in every language. `href` turns a site path ("/de/guides/") into the link to
 * write in the HTML, so the Vite base path is applied in one place.
 */
export function buildPages(href = (path) => path) {
  const pages = locales.flatMap((locale) => build(locale, href));
  const byKey = {};
  for (const page of pages) (byKey[page.key] ||= []).push(page);
  for (const page of pages) {
    page.url = `${config.siteUrl}${page.path}`;
    page.alternates = byKey[page.key].map((other) => ({ tag: other.locale.tag, name: other.locale.name, code: other.locale.code, path: other.path, url: `${config.siteUrl}${other.path}` }));
  }
  return pages;
}

/** The older English pages that are not generated here, for the sitemap and llms.txt. */
export const staticPages = [
  { path: config.links.support, label: 'Support' },
  { path: config.links.privacy, label: 'Privacy policy' },
  { path: config.links.terms, label: 'Terms of use' },
];
