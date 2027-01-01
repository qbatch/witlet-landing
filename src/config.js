/**
 * Single source of truth for names, requirements and links.
 * Change values here; copy in content.js reads from this object.
 * Keep this file free of browser-only APIs: vite.config.js imports it
 * at build time to pre-render the page.
 */
export const config = {
  productName: 'Witlet',
  /** The full name on the Mac App Store listing. */
  appStoreName: 'Witlet: Private Local AI Chat',
  companyName: 'Qbatch',
  copyrightYear: 2026,

  // Absolute production URL, used for canonical and Open Graph tags.
  siteUrl: 'https://witlet.lixul.com',

  /** Shown on the privacy policy, terms and support page. */
  policyUpdated: '1 January 2027',

  /**
   * Is version 1.2.0 (iPhone and iPad, Voice Mode) live on the App Store? While this is false the
   * page says "Coming soon" for them and describes a Mac app. Set it to true on release day: the
   * badges, the hero, the requirements, the FAQ and the search data follow.
   */
  mobileLive: true,

  /** Spoken languages in 1.3.0 and the size of one download: speech-packs.json in the app. */
  speech: {
    languages: 95,
    download: 'about 35 MB',
  },

  requirements: {
    chip: 'Apple silicon (M1 or newer)',
    os: 'macOS 14 Sonoma or later',
    minMemory: '8 GB',
    recommendedMemory: '16 GB',
    mobileOs: 'iOS or iPadOS 17 or later',
  },

  /**
   * Mac App Store listing. Leave empty until the listing is live;
   * the download section then tells people to search the store.
   * Same ID as AppLinks.appStoreID in the Mac app.
   */
  appStore: 'https://apps.apple.com/app/id6839100488',

  /**
   * Public support address. Shown on the support page when set.
   * Leave empty rather than publishing an address that isn't monitored.
   */
  supportEmail: '',

  /**
   * IndexNow key (indexnow.org). Not a secret: the build publishes it at /<key>.txt so Bing,
   * Yandex and Naver can check that URL submissions come from this site.
   */
  indexNowKey: '60fabed6e9d9d409ce891ee10da8faf5',

  /** Other apps from the same maker, linked in every page's footer. Names are product names, not translated. */
  family: {
    label: 'More apps from Lixul',
    home: 'https://lixul.com/',
    apps: [
      { name: 'Passport Photo Fit', url: 'https://passportphotofit.lixul.com/' },
      { name: 'PaperTidy', url: 'https://papertidy.lixul.com/' },
      { name: 'Litenly', url: 'https://litenly.lixul.com/' },
    ],
  },

  links: {
    guides: '/guides/',
    privacy: '/privacy.html',
    terms: '/terms.html',
    support: '/support.html',
  },
};
