import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { defineConfig, loadEnv } from 'vite';
import { config as site } from './src/config.js';
import { notFoundPage, renderDocument } from './src/guides/layout.js';
import { buildPages } from './src/guides/pages.js';
import { llms, robots, sitemap } from './src/guides/site-files.js';
import { renderPage } from './src/templates/index.js';

/**
 * Pre-renders all copy into every HTML entry (see src/templates/index.js).
 * Vite restarts the dev server when content.js or config.js change,
 * because they are dependencies of this config file.
 */
function prerender(base) {
  return {
    name: 'witlet-prerender',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        return renderPage(html, { path: ctx?.path || '/', base });
      },
    },
  };
}

/**
 * The guide pages (src/guides): one per model, Mac memory size, task, document type and
 * feature, in every language, plus sitemap.xml, robots.txt, llms.txt, 404.html and the
 * IndexNow key file. They are written straight into dist/ after Vite's own build, with the
 * same CSS and JavaScript tags as the hand-made pages. In dev they are served on request.
 */
function guides(base) {
  const href = (path) => `${base}${path.replace(/^\//, '')}`;
  let outDir = 'dist';

  const documents = (assets) => {
    const pages = buildPages(href);
    const missing = notFoundPage();
    const files = pages
      .filter((page) => !page.external)
      .map((page) => [`${page.path.slice(1)}index.html`, renderDocument(page, pages, href, assets)]);
    files.push(['404.html', renderDocument({ ...missing, main: missing.main(href) }, pages, href, assets)]);
    return { pages, files };
  };

  return {
    name: 'witlet-guides',
    configResolved(resolved) {
      outDir = resolved.build.outDir;
    },
    configureServer(server) {
      const assets = '<script type="module" src="/src/main.js"></script>';
      server.middlewares.use(async (req, res, next) => {
        try {
          const url = (req.url || '').split('?')[0];
          if (!url.startsWith(base)) return next();
          const wanted = url.slice(base.length).replace(/\/$/, '/index.html').replace(/^$/, 'index.html');
          const found = documents(assets).files.find(([file]) => file === wanted);
          if (!found) return next();
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(await server.transformIndexHtml(url, found[1]));
        } catch (error) {
          next(error);
        }
      });
    },
    closeBundle() {
      if (this.meta.watchMode) return;
      // Reuse the tags Vite wrote for a hand-made page, so hashes always match.
      const built = readFileSync(join(outDir, 'support.html'), 'utf8');
      const assets = (built.match(/<(?:script type="module"|link rel="(?:modulepreload|stylesheet)")[^>]*>(?:<\/script>)?/g) || []).join('\n    ');
      if (!assets.includes('stylesheet')) throw new Error('Could not find the built CSS and JavaScript tags in support.html');
      const { pages, files } = documents(assets);
      const today = new Date().toISOString().slice(0, 10);
      files.push(
        ['sitemap.xml', sitemap(pages, today)],
        ['robots.txt', robots()],
        ['llms.txt', llms(pages)],
        [`${site.indexNowKey}.txt`, site.indexNowKey],
      );
      for (const [file, text] of files) {
        const target = join(outDir, file);
        mkdirSync(dirname(target), { recursive: true });
        writeFileSync(target, text);
      }
      console.log(`guides: wrote ${files.length} files (${pages.length} pages in the sitemap)`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const base = env.VITE_BASE_PATH || '/';
  return {
    // e.g. VITE_BASE_PATH=/witlet-landing/ for GitHub Pages project sites.
    base,
    plugins: [prerender(base), guides(base)],
    build: {
      target: 'es2022',
      cssMinify: true,
      rollupOptions: {
        input: {
          main: resolve('index.html'),
          privacy: resolve('privacy.html'),
          terms: resolve('terms.html'),
          support: resolve('support.html'),
        },
      },
    },
  };
});
