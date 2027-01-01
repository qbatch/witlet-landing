# Witlet — landing page

Marketing site for **Witlet** (**Witlet: Private Local AI Chat** on the App Store), a native app for Mac, iPhone and iPad. It checks the device, shows
which private offline models fit the job you want, and sets one up. Chats,
files, pictures, meeting recordings and dictation stay on the device, and on the Mac Quick Ask works from
any app. There is no account and no in-app
subscription.

Vite + vanilla JavaScript. One runtime dependency: `gsap` (ScrollTrigger included).
No CSS framework, no videos/Lottie, no web fonts. Every graphic is HTML, CSS or
inline SVG, except the app icon.

## Quick start

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # outputs dist/
npm run preview   # serves dist/ at http://localhost:4173
```

Requires Node 20.19+ or 22.12+ (Vite 8).

## Project structure

```
witlet-landing/
├── index.html                # semantic shell: <section>s with ids + data-scene, render markers
├── vite.config.js            # base path from VITE_BASE_PATH + the pre-render plugin
├── .env.example              # VITE_WAITLIST_ENDPOINT, VITE_BASE_PATH
├── public/
│   ├── favicon.png           # Witlet mark, 64 px (from the Mac app's Branding/witlet)
│   ├── apple-touch-icon.png  # the square icon artwork, 180 px (iOS rounds it)
│   ├── witlet-icon.png       # app icon tile, 256 px: hero and download section
│   ├── witlet-mark.png       # header and footer logo, 128 px
│   └── og-image.png          # share image, 1200×630 (scripts/og)
└── src/
    ├── main.js               # boot: styles, header, FAQ, reveals, lazy scene registry
    ├── config.js             # name, prices, requirements, links, site URL
    ├── content.js            # ALL page copy
    ├── data/demo.js          # Scene 4 mapping (memory × job → bar + sentence)
    ├── lib/
    │   ├── motion.js         # easing/durations, reduced-motion check, observers, reveal
    │   ├── tween.js          # GSAP + ScrollTrigger registration, typeIn(), DRAW
    │   ├── dom.js            # qs/qsa, esc, typewriter helpers
    │   └── waitlist.js       # submitWaitlist(), isValidEmail()
    ├── components/
    │   ├── appWindow.js      # reusable macOS-style window markup
    │   ├── accordion.js      # accessible FAQ (markup + behaviour)
    │   └── segmented.js      # accessible radio-group control (markup + behaviour)
    ├── templates/            # section markup, pre-rendered into index.html
    │   ├── index.js          # region map + renderPage()
    │   ├── chrome.js         # <head> meta, header, footer
    │   ├── sections.js       # one function per section
    │   ├── visuals.js        # scene illustrations (final-state markup)
    │   └── icons.js          # inline SVG icons
    ├── scenes/               # one module per signature scene; init(root) → cleanup
    │   ├── hero.js  jargon.js  journey.js  demo.js  privacy.js  pillars.js  cta.js
    └── styles/
        ├── tokens.css        # colours (light/dark), type scale, spacing, radii, shadows, easing
        ├── base.css          # reset, typography, layout utilities, focus, reveal
        ├── components.css    # buttons, cards, app window, forms, accordion, segmented, switch
        └── sections.css      # per-section layout and scene styles
```

### Changes from the suggested structure, and why

- **`src/templates/` (added).** A small Vite plugin in `vite.config.js` replaces
  `<!-- render:name -->` markers in `index.html` with real HTML built from
  `content.js` at dev and build time. The page therefore ships as plain HTML:
  the headline shows on first paint, there is no layout shift, search engines see
  all copy, and everything is readable even if JavaScript fails.
- **`src/lib/tween.js` (added).** Holds the GSAP imports, so the boot bundle
  stays GSAP-free. GSAP loads with the first scene that needs it.
- **Pinned section uses CSS `position: sticky`** inside a 250vh track, with
  ScrollTrigger mapping scroll progress to steps. That avoids ScrollTrigger's
  pin-spacer (which shifts layout when a lazily-loaded scene starts) and keeps
  scrolling native.

## Editing

| What | Where |
| --- | --- |
| Product name, company, prices, requirements, footer links, site URL | `src/config.js` |
| Any words on the page (headlines, FAQ, form messages, meta description) | `src/content.js` |
| Job cards (used by the journey and the demo) | `jobs` in `src/content.js` |
| Demo outcomes per memory size/job | `src/data/demo.js` |
| Colours, type sizes, spacing, shadows, easing | `src/styles/tokens.css` (`action` = main buttons, `accent` = links, selection and private, `fit` = fits, `brand` = the icon's colours). The app's are in its `Branding/README.md` |
| Whether iPhone, iPad and Voice Mode show as "New" or "Coming soon" | `mobileLive` in `src/config.js` |
| Logo files | copied from the app repo's `Branding/witlet`; the list is in its `Branding/README.md` |

Copy edits restart the dev server automatically (the content files are
dependencies of `vite.config.js`). Copy rules: plain, warm English; no
"LLM / tokens / quantization / parameters / GPU / inference / VRAM"; describe
outcomes, not specs; no testimonials, ratings, user counts, press logos or
benchmark numbers; say "other apps", not competitor names; no Apple logos.

## Guide pages, languages and search files

`src/guides/` builds one page per model, Mac memory size, built-in assistant, document type
and feature, in every language in `src/guides/locales/`, plus a directory (`/guides/`) and a
landing page per language (`/de/`, `/es/`, …). English pages have no prefix. They are written
into `dist/` after Vite's build by the `witlet-guides` plugin in `vite.config.js`, and served
on request by `npm run dev`.

| What | Where |
| --- | --- |
| Model facts (sizes, licences, specs, starred picks) | `src/guides/models.json`, copied from the Mac app's catalog |
| Limits, file types, the memory-fit formula | `src/guides/facts.js` (mirrors `ModelFootprint`, `MacProfile` and `ModelFit` in the app) |
| Words, per language | `src/guides/locales/<code>.js`: same keys in every file, `en.js` is the source |
| Page structure, links, tables | `src/guides/pages.js` |
| `<head>`, hreflang, structured data, header and footer | `src/guides/layout.js` |
| `sitemap.xml`, `robots.txt`, `llms.txt` | `src/guides/site-files.js` |
| Share image (`public/og-image.png`, 1200×630) | `scripts/og/og-image.html`, rendered by `node scripts/og/render.mjs` |

Rules for these pages:

- **Only what the live app does.** Pages describe the version on the Mac App Store. When a
  release goes live, check `docs/CHANGELOG.md` in the app repo and add or change pages then,
  not before. On the home page, features of the next version may appear marked "Coming soon".
- **Model facts are never typed by hand.** After the app's catalog changes, run
  `npm run models -- <path to the app's Resources/catalog.json> <YYYY-MM-DD>` and rebuild. Pages
  show that date as "Facts checked".
- **Fit ratings** use the app's memory formula for a typical Mac of each size, and every page
  says the app measures the real Mac. If the formula changes in the app, change `facts.js`.
- **Languages** use the app's own interface words (`Localizable.xcstrings`). A new language
  is a new file in `locales/` and a line in `locales/index.js`. These pages name models and use
  some technical words on purpose; the plain-language rules below still apply to the home page.
- **Check before every push:** `npm run build && npm run check:site`. It reads every built page
  for missing or over-long titles and descriptions, more than one `<h1>`, broken links, unfilled
  `{slots}`, invalid structured data, hreflang pairs that don't link back, duplicate titles and
  names, and a sitemap or `llms.txt` that misses a page.

`/<indexNowKey>.txt` (the key is in `src/config.js`, and is public on purpose) lets Bing,
Yandex and Naver accept URL submissions for this site through IndexNow.

## Waitlist endpoint

The site no longer shows a waitlist form. The app is finished, and the last
section points at the Mac App Store (`config.appStore`). `src/lib/waitlist.js`
is still here if a form comes back. It sends a JSON `POST` to `VITE_WAITLIST_ENDPOINT`:

```json
{ "email": "person@example.com", "job": "write", "source": "landing-page" }
```

1. Copy `.env.example` to `.env` and set `VITE_WAITLIST_ENDPOINT=https://…`.
2. Any 2xx response counts as success; anything else shows the error message.
3. The endpoint must allow CORS from your site's origin.

With no endpoint set, submissions are **simulated locally**: nothing leaves the
browser. A filled honeypot field (`website`) also returns success without
sending. The page never logs form data.

Works with your own API, a serverless function, Formspree, Basin, or a
mailing-list provider's JSON endpoint.

## Deploying `dist/`

Set environment variables in the host's dashboard (Vite inlines them at build time).

### GitHub Pages (production)

The site and the Mac app's model catalog are served from GitHub Pages at
`https://witlet.lixul.com`. `.github/workflows/deploy-pages.yml` builds and
deploys `dist/` on every push to `main`, and can be run by hand from the
*Actions* tab.

1. In the repository, open *Settings ▸ Pages* and set *Source* to **GitHub Actions**.
2. Under *Custom domain*, enter `witlet.lixul.com` and save. At the DNS provider for
   `lixul.com`, add a `CNAME` from `witlet` to `ali-mustafa-qbatch.github.io`.
   No `CNAME` file is needed: Pages ignores it for sites deployed by a workflow.
3. Once the certificate is issued, turn on **Enforce HTTPS**.

The workflow reads the base path from Pages, so the build is right for the custom
domain (`/`) and for `https://ali-mustafa-qbatch.github.io/witlet-landing/` alike.
Links to the policy and support pages end in `.html` (`/privacy.html`, `/terms.html`,
`/support.html`), the files Pages serves, and the canonical URLs match. The Mac app
links to the same addresses.

Pages doesn't read `public/_headers`. It serves the catalog as `application/json`
with its own short cache and an ETag, so the app's daily check is usually answered
with `304 Not Modified`, and a new catalog reaches everyone within minutes.

### Model catalog (`public/catalog/v1.json`)

The Witlet Mac app reads `https://witlet.lixul.com/catalog/v1.json` at most once a day. It only uses the file if its signature matches a key built into the app. Otherwise it keeps its built-in catalog.

- **Never edit `v1.json` by hand.** Any change breaks the signature. Make it in the Mac app repo with `node Scripts/publish-catalog.mjs --key-id 2026-11`, then commit and push this repo.
- **Never move or rename it.** Every shipped copy of the app keeps reading that exact path. A future format would go next to it as `v2.json`.
- `npm run build` runs `scripts/check-catalog.mjs`, which checks the signature against `catalog-keys.json` (public keys only). If the file is missing, edited or signed with an unknown key, the build fails, nothing is deployed, and Pages keeps serving the last good site. Run `npm run check:catalog` to check `public/` without building.

### Other hosts

- **Cloudflare Pages** or **Netlify**: build command `npm run build`, output
  directory `dist`. Both apply `public/_headers` (the catalog's content type and a
  5-minute cache).

Whichever host serves `witlet.lixul.com`, the catalog must stay at
`https://witlet.lixul.com/catalog/v1.json`, and the policy pages at their `.html`
addresses: shipped copies of the Mac app open them.

## Design and motion

**Visual direction.** Calm and native: near-white / near-black neutrals, ink
buttons (paper in dark mode) and one iris accent from the icon, as in the app, with
green only for what fits, system fonts with tight display headings, and macOS-style app windows
as the centrepiece. Each section has one motion moment that explains the
product. Easing is `cubic-bezier(0.22, 1, 0.36, 1)` (GSAP `expo.out`), with
200–700 ms durations and a 70 ms stagger. Only `transform`, `opacity` and SVG
`stroke-dashoffset` animate.

| Scene | Trigger | Sequence | Reduced motion / no JS |
| --- | --- | --- | --- |
| 1 Hero | page load, once | window rises (0.9 s) → scan line sweeps (1.4 s) → three gauges fill and count up (1.3 s) → verdict + check (0.6 s) → morphs into the model list → cards settle → B lifts, "Recommended" badge pops, check draws → Replay button. Pauses off-screen. | Final frame: verdict, three models, B recommended |
| 2 Jargon | scroll (scrubbed) | jargon chips drift (CSS, paused off-screen) → pulled to centre and collide → compress and dissolve → plain line resolves | Struck-through chips above the plain line |
| 3 How it works | scroll, ≥900 px | 200vh sticky track; progress line scrubs; active step highlights; window cross-fades per step and plays that pane: welcome, Mac check, job cards, model list, chat streams | Full step list + chat pane. Mobile: vertical timeline with reveals |
| 4 Demo | click / keys | memory bar blocks move and resize (700 ms); sentence cross-fades and is announced; first view builds the bar block by block | Same interaction, instant |
| 5 Privacy | switch | Wi-Fi arcs fade outside-in; airplane and Offline badge settle in; answer re-types; "0 bytes sent" dot pulses calmly | Same states, no typing or pulse |
| 6 Pillars | reveal | cards fade up with stagger; icons draw stroke by stroke; lift on hover/focus | Icons drawn, cards visible |
| 7 CTA | on-screen | three soft accent gradients drift slowly (28–40 s) behind the download card | No drift |

Scenes initialise lazily when within ~600 px of the viewport, and loops pause
off-screen. Each scene has an `sr-only` text description; illustrations are
`aria-hidden`.

## Verified

- `npm run build` succeeds. JS is about 57 KB gzipped in total (GSAP ≈ 45 KB, loaded
  lazily); CSS 9.5 KB.
- 1440×900 and 375×812: no horizontal scroll; hero, pinned story (desktop) and
  timeline (mobile), demo, privacy switch, FAQ and form all work.
- Light and dark themes.
- Reduced motion (headless Chrome `--force-prefers-reduced-motion`): every scene
  shows its readable final state; no pinning.
- Keyboard: skip link, header, segmented controls (arrows, Home/End, one tab
  stop each), switch, accordion, form with announced errors.
- No console errors or warnings on the production build.
- **Not run:** Lighthouse, and screen-reader testing (VoiceOver). Do both before launch.

## Before launch: placeholders and TODOs

- [ ] Mac App Store URL → `config.appStore` (the download section tells people to search until this is set).
- [ ] Support email → `config.supportEmail` (the support page shows it when set).
- [ ] Privacy policy: say how long support reports are kept, and give an email address for privacy requests.
- [ ] Publish only once 1.3.0 is on the App Store: the site describes it as released.
- [ ] Have a fluent reader check the Voice Mode, iPhone and iPad, dictation and meetings guides in each language.
- [ ] Have the privacy policy and terms reviewed before the App Store submission.
- [ ] Review the illustrative numbers: hero gauges (16 GB, 212 GB free) and the model sizes in the hero and journey ("About 2/3/4 GB"). The demo's memory split in `src/data/demo.js` is shared with the Mac app and must stay in lockstep with it.
- [ ] Run Lighthouse (target 95+ for Performance, Accessibility, SEO) and a VoiceOver pass.
