/**
 * All page copy lives here. Edit words in this file only; layout and
 * motion code read from it. Names and requirements come from config.js
 * so they stay consistent everywhere.
 *
 * House rules: short, warm, plain English. No jargon (see README).
 * The product story matches the Mac app: five setup steps, then an
 * offline chat, plus Quick Ask from other apps. There is no side-by-side
 * test drive, no account, and no free/pro split inside the app.
 * When the app gains a feature, check docs/CHANGELOG.md in the Mac app
 * repo against the included items, FAQ, policies and support answers.
 */
import { config } from './config.js';

const name = config.productName;
const req = config.requirements;
/** iPhone, iPad and Voice Mode are out, so they are no longer "coming soon". */
const mobile = config.mobileLive;
const spoken = config.speech;

/** The job cards. Same ids and order as Job.swift in the Mac app. */
export const jobs = [
  { id: 'write', label: 'Write and rewrite', summary: 'Emails, letters and posts, in your own voice' },
  { id: 'summarise', label: 'Summarise documents', summary: 'The key points of long reports and articles' },
  { id: 'study', label: 'Study and explain', summary: 'Clear, step-by-step explanations of new topics' },
  { id: 'translate', label: 'Translate', summary: 'Natural translations between languages' },
  { id: 'brainstorm', label: 'Brainstorm and plan', summary: 'Ideas, names, outlines and plans' },
  { id: 'code', label: 'Help with code', summary: 'Explain, fix and write code' },
];

export const content = {
  meta: {
    title: `Private AI chat for Mac, iPhone and iPad — ${name}`,
    description: `${name} sets up an AI model that fits your Mac, iPhone or iPad. Chat offline, talk hands-free, ask your own files and get meeting notes. No account.`,
    ogImage: '/og-image.png',
    ogImageAlt: `${name}: private AI that just works on the Mac you already own.`,
  },

  skipLink: 'Skip to content',

  nav: {
    homeLabel: `${name} home`,
    links: [
      { href: '#how', label: 'How it works' },
      { href: '#features', label: 'Features' },
      { href: config.links.guides, label: 'Guides' },
      { href: config.links.privacy, label: 'Privacy' },
      { href: config.links.support, label: 'Support' },
    ],
    cta: 'Get the app',
    ctaHref: '#download',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
  },

  hero: {
    eyebrow: mobile ? 'For Mac, iPhone and iPad' : 'For Macs with Apple silicon',
    title: 'Private AI that just works on the Mac you already own.',
    subtitle: `Chat, ask your own files and get meeting notes, all on your Mac. ${name} finds the AI models that fit it and sets one up. On iPhone and iPad too. No account, and no technical questions.`,
    primaryCta: 'Get the app',
    secondaryCta: 'See how it works',
    note: 'No account. Works offline after one download.',
    replay: 'Replay',
    replayLabel: 'Replay the animation',
    visual: {
      windowTitle: `${name}`,
      checking: 'Checking this Mac…',
      gauges: [
        { id: 'chip', label: 'Chip', text: 'M series', ratio: 1 },
        { id: 'memory', label: 'Memory', count: 16, suffix: ' GB', ratio: 0.5 },
        { id: 'disk', label: 'Storage', count: 212, suffix: ' GB', ratio: 0.62 },
      ],
      verdict: 'Your Mac can comfortably run medium-sized AI models.',
      promptLabel: 'For this job',
      prompt: 'Write and rewrite',
      pick: 'Recommended',
      cards: [
        { id: 'A', size: 'About 1.5 GB', fit: 'Excellent fit', speed: 'Faster than you read' },
        { id: 'B', size: 'About 3 GB', fit: 'Excellent fit', speed: 'Keeps up with your reading', recommended: true },
        { id: 'C', size: 'About 4 GB', fit: 'Good fit', speed: 'About reading speed' },
      ],
    },
    srDescription:
      'Illustration: the app checks a Mac’s chip, memory and storage and concludes, “Your Mac can comfortably run medium-sized AI models.” Three models, labelled A, B and C, are then described in plain words. B is marked Recommended.',
  },

  problem: {
    eyebrow: 'The problem',
    title: 'Running AI on a Mac got easy. Choosing it didn’t.',
    intro: 'Other apps hand you a long catalog and wish you luck. Here is what usually happens next.',
    points: [
      {
        title: 'Jargon everywhere',
        text: 'Labels like “14B” and “Q4_K_M” say nothing about whether a model will run well on your Mac.',
      },
      {
        title: 'The wrong-size download',
        text: 'Pick one too big for your Mac and everything freezes, or replies crawl out a word at a time.',
      },
      {
        title: 'No way to judge first',
        text: 'You only find out if it fits after a download of several gigabytes. Most people give up here.',
      },
    ],
    jargon: {
      chips: ['14B', 'Q4_K_M', 'GGUF', 'ctx 32K', 'GPU offload', '7.2 GB'],
      label: `What ${name} tells you instead`,
      plain: ['Excellent fit', 'Faster than you read', 'leaves room for your apps'],
      srDescription:
        'Illustration: confusing labels such as 14B, Q4_K_M, GGUF, ctx 32K, GPU offload and 7.2 GB collapse into one plain line: “Excellent fit · Faster than you read · leaves room for your apps.”',
    },
  },

  journey: {
    eyebrow: 'How it works',
    title: 'From “I’d like a private assistant” to chatting offline.',
    intro: 'Five calm steps. A few minutes, plus the download.',
    progressLabel: 'Step {n} of 5',
    steps: [
      { title: 'Welcome', text: 'A privacy promise up front. No account to create.' },
      { title: 'Your Mac', text: 'Chip, memory and storage. Then one sentence about what this Mac can run.' },
      { title: 'Your task', text: 'The kind of help you want: writing, summaries, study, translation, planning or code.' },
      {
        title: 'Choose a model',
        text: 'Every model, with how well it fits and how fast it would write, in plain words. Recommended ones are starred.',
      },
      { title: 'Download, then chat', text: 'One download. Then a chat that works offline. Add or remove models any time.' },
    ],
    panes: {
      welcome: {
        title: 'Private AI, right on your Mac',
        text: 'Everything stays on this Mac. No account needed.',
        button: 'Get Started',
      },
      check: {
        rows: [
          { label: 'Chip', value: 'M series', ratio: 1 },
          { label: 'Memory', value: '16 GB', ratio: 0.5 },
          { label: 'Storage', value: '212 GB', ratio: 0.62 },
        ],
        verdict: 'Your Mac can comfortably run medium-sized AI models.',
      },
      questions: {
        title: 'What would you like help with?',
        selected: 'write',
        caption: 'Emails, letters and posts, in your own voice',
      },
      models: {
        title: 'Picked for your Mac',
        items: [
          { id: 'A', note: 'Quick and light', fit: 'Excellent fit', size: 'About 1.5 GB' },
          { id: 'B', note: 'Balanced', fit: 'Excellent fit', size: 'About 3 GB', recommended: true },
          { id: 'C', note: 'Most thorough', fit: 'Good fit', size: 'About 4 GB' },
        ],
        pick: 'Recommended',
        footer: 'Names stay hidden. Technical details are there if you want them.',
      },
      chat: {
        badge: 'Offline',
        messages: [
          { from: 'you', text: 'Can you make this sound a bit friendlier?' },
          {
            from: 'assistant',
            text: 'Of course. “Hi Sam, hope your week’s going well. Just a gentle nudge about invoice 1042. Could you let me know when to expect payment?”',
          },
        ],
        footer: 'Nothing leaves your Mac',
        placeholder: 'Ask anything…',
      },
    },
  },

  demo: {
    eyebrow: 'What can my Mac do?',
    title: 'See what fits before you download anything.',
    intro: 'Choose a memory size and a job. The bar shows how your Mac’s memory might be shared, with room to spare.',
    memoryLabel: 'Memory in your Mac',
    jobLabel: 'What you want help with',
    barLabel: 'How memory might be shared',
    segments: { os: 'macOS', apps: 'Your apps', model: 'AI model', headroom: 'Room to spare' },
    amount: 'about {n} GB',
    amountSmall: 'under 1 GB',
    shortlist: {
      title: 'What the app might recommend',
      note: 'In the app these are starred. Every model also gets a plain fit, from Excellent fit down to Won’t run, and a writing speed such as Faster than you read. You pick one, then download it. Option C is the one shown in the bar. Real names stay hidden unless you open Technical details.',
      option: 'Option {id}',
      columns: {
        option: 'Option',
        style: 'Style',
        download: 'Download',
        starts: 'Starts answering',
        pace: 'Writing pace',
        roomLeft: 'Room to spare',
      },
    },
    resultLabel: 'What to expect',
    note: 'Illustrative. The app measures your actual Mac.',
    hint: 'Not sure how much memory you have? Open the Apple menu and choose About This Mac.',
  },

  /** The big features, each with a small illustration (templates/visuals.js, highlightVisual). */
  highlights: {
    eyebrow: 'Features',
    title: 'More than a chat. Still only on your Mac.',
    intro: 'Your files, your meetings and your pictures, answered by a model that never sends them anywhere.',
    items: [
      {
        id: 'library',
        title: 'Ask your own files',
        text: 'Add folders to the Library, then search them as you type or ask a question. Answers show the file and the place they came from. When nothing matches, it says so.',
        visual: {
          question: 'When does the lease end?',
          answer: 'It ends on 31 March 2027. You need to give two months’ notice.',
          sources: [
            { n: 1, file: 'Lease 2025.pdf', place: 'page 3' },
            { n: 2, file: 'Flat notes.md', place: 'Moving out' },
          ],
        },
      },
      {
        id: 'meetings',
        title: 'Meeting notes that write themselves',
        text: 'Record a meeting or a voice note and watch the words appear. When you stop, you get a summary, decisions and action items, each with the time it was said.',
        visual: {
          name: 'Team catch-up',
          time: '24:10',
          heading: 'Action items',
          actions: [
            { text: 'Send the new budget to Priya', at: '04:12', done: true },
            { text: 'Book the venue for March', at: '11:38' },
            { text: 'Ask Tom about the photos', at: '19:05' },
          ],
        },
      },
      {
        id: 'tables',
        title: 'Turn a picture into a table',
        text: 'Point it at a photo of a table. Check the cells it wasn’t sure of, then copy it or save it as Excel or CSV.',
        visual: {
          rows: [
            ['Item', 'Qty', 'Price'],
            ['Oat milk', '2', '3.80'],
            ['Coffee', '1', '9.50'],
            ['Bread', '3', '6.60'],
          ],
          unsure: [3, 1],
          actions: ['Copy', 'CSV', 'Excel'],
        },
      },
      {
        id: 'shortcuts',
        title: 'Shortcuts, Spotlight and Siri',
        text: 'Ask a question or summarise text without opening the window, and pass the answer on to the next step.',
        visual: { query: 'Summarise with Witlet', results: ['Ask Witlet', 'Run Quick Action', 'Open Quick Ask'] },
      },
      {
        id: 'assistants',
        title: 'Assistants you make yourself',
        text: 'Give one a name, an icon and instructions. Send it to a friend as a small file. Your chats aren’t in it.',
        visual: { name: 'Recipe Coach', note: 'Suggests dinners from what’s in the fridge', action: 'Share' },
      },
    ],
    illustration: 'Illustrations with made-up examples.',
    upcoming: {
      badge: mobile ? 'New' : 'Coming soon',
      items: [
        {
          id: 'voice',
          title: 'Voice Mode',
          text: 'Talk with your model hands-free. It listens, answers aloud and stops when you cut in. No recording is kept.',
        },
        {
          id: 'speech',
          title: 'Speak in your own language',
          text: `A new speech engine with ${spoken.languages} languages and variants. Choose yours, download it once (${spoken.download}), and your words appear in the message as you talk.`,
        },
        {
          id: 'mobile',
          title: `${name} on iPhone and iPad`,
          text: 'The same private chat in your pocket, with photos, scans and files. Swipe across for your chats, or hold the microphone to dictate.',
        },
      ],
    },
  },

  pillars: {
    eyebrow: 'Why it’s different',
    title: 'Six promises, kept by design.',
    items: [
      { icon: 'target', title: 'Chosen for your job', text: 'Tell it what you need help with. Recommendations start from that, not from a raw catalog.' },
      { icon: 'gauge', title: 'A fit you can read', text: 'Excellent fit, Good fit, Poor fit, or Won’t run. Speed in words, such as Faster than you read.' },
      { icon: 'proof', title: 'Never freezes your Mac', text: 'It won’t load a model your Mac can’t handle, or one that doesn’t fit in the memory free right now.' },
      { icon: 'speech', title: 'Plain language', text: 'No model names or jargon unless you turn on Technical details.' },
      { icon: 'lock', title: 'Truly offline and private', text: 'No account and no analytics. Chats, files, pictures, recordings and dictation stay on your Mac.' },
      { icon: 'rise', title: 'Switch any time', text: 'Download another model in the background, or remove one. Your chats stay either way.' },
    ],
  },

  included: {
    eyebrow: 'In the chat',
    title: 'A normal chat, once the model is on your Mac.',
    intro: 'Everything here is in the app. Nothing is locked behind a subscription.',
    items: [
      {
        icon: 'mic',
        title: 'Dictate on this Mac',
        text: `Your words appear in the message box as you talk, in any of ${spoken.languages} languages and variants. Nothing is sent until you send the message.`,
      },
      { icon: 'photo', title: 'Show it pictures', text: 'Any model can work with the text in a picture. One that can see takes up to four pictures a message.' },
      { icon: 'doc', title: 'Ask about documents', text: 'Attach PDFs, Word files, spreadsheets and more. They’re read on your Mac, and answers point to the page they come from.' },
      { icon: 'chats', title: 'Keep several chats', text: 'Search, rename, pin and archive them. Group the ones that belong together into projects.' },
      { icon: 'bolt', title: 'Ask from any app', text: 'Select text and choose Ask Witlet from the Services menu, or press Control-Option-Command-Space. A small panel answers over the app you’re in.' },
      { icon: 'share', title: 'Share and export', text: 'Save or share a chat as plain text, Markdown or a PDF. Export All Chats keeps a copy of everything in one file.' },
      { icon: 'globe', title: 'In your language', text: `The app comes in ${mobile ? 18 : 13} languages, including Arabic with a right-to-left layout.` },
      { icon: 'keys', title: 'Shortcuts for the rest', text: 'A command palette with Command-K, and every shortcut listed with Command-slash.' },
      { icon: 'meter', title: 'See when a chat fills up', text: 'A small meter shows how much of the conversation the model can still hold.' },
      { icon: 'models', title: 'Manage models', text: 'See type, fit, memory, size and licence. Filter to what’s downloaded. Remove one when you want the space back.' },
      { icon: 'help', title: 'Help inside the app', text: 'Report a problem and read the reply without leaving Witlet. You see what’s in a report before it’s sent.' },
      { icon: 'terminal', title: 'For developers', text: 'An optional local server lets editors and scripts on your Mac use the models you downloaded. It’s off until you turn it on.' },
    ],
  },

  privacy: {
    eyebrow: 'Privacy',
    title: 'Turn off the internet. Keep going.',
    text: 'After the model download, chat runs on your Mac. Your words never leave it. Try the switch.',
    points: ['No account', 'Chats, files, pictures, recordings and dictation stay here', 'Works in airplane mode'],
    policyLabel: 'Read the privacy policy',
    toggle: 'Airplane mode',
    statusOn: 'Airplane mode is on. It’s still answering.',
    statusOff: 'Connected, and still nothing from the chat is sent.',
    windowTitle: name,
    badge: 'Offline',
    question: 'Summarise this contract clause in plain English.',
    answer: 'Either side can end the agreement with 30 days’ written notice. Work already done still has to be paid for.',
    bytes: 'Nothing leaves your Mac',
    srDescription:
      'Illustration: a small chat window keeps answering a question after airplane mode is switched on. The status reads “Nothing leaves your Mac”.',
  },

  personas: {
    eyebrow: 'Who it’s for',
    title: 'For people who just want it to work.',
    items: [
      {
        role: 'A lawyer',
        title: 'Finding the clause, offline',
        text: 'Add the case folder to the Library and ask which contract mentions it. The answer names the file and the page. Client details stay on the Mac.',
      },
      {
        role: 'A student',
        title: 'Studying with no signal',
        text: 'Step-by-step explanations on an 8 GB MacBook Air, including on a train. Dictate a question when typing isn’t convenient.',
      },
      {
        role: 'A retired teacher',
        title: 'Who doesn’t know what any of these model names mean',
        text: 'And never needs to. Pick the kind of help you want, then pick the description you like. Technical details stay closed.',
      },
    ],
    footnote: 'Illustrative examples, not customer stories.',
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Questions, answered plainly.',
    more: 'More answers on the support page',
    items: [
      {
        q: 'Is it really offline?',
        a: `After the model is on your Mac, chat runs there. Turn on airplane mode and keep going. Once a day, if you are online, ${name} may fetch a small signed list of models. That check sends nothing about you or your Mac. Help & Support goes online too, once you open it to report a problem.`,
      },
      {
        q: mobile ? 'Which devices work?' : 'Which Macs work?',
        a: `A Mac with ${req.chip}, running ${req.os}. ${req.minMemory} of memory works for small models. ${req.recommendedMemory} or more is more comfortable.${
          mobile
            ? ` Or an iPhone or iPad with ${req.mobileOs}. Setup checks the device, and says so if it can’t run a model. The Library, meetings, Quick Ask and Shortcuts are only on the Mac.`
            : ' Versions for iPhone and iPad are on the way.'
        }`,
      },
      {
        q: 'How big are the downloads?',
        a: 'It depends on your Mac and the model. The list shows each download size before anything starts, and setup downloads only the one you pick. You can add another later, in the background, while you keep chatting.',
      },
      {
        q: 'How do I choose a model?',
        a: 'Every model is described in plain words: Excellent fit, Good fit, Poor fit, or Won’t run, and a writing speed such as Faster than you read. The ones recommended for your Mac and your job are starred. Technical details stay off unless you turn them on.',
      },
      {
        q: 'How is this different from an online chatbot?',
        a: `Online assistants run on someone else’s computers, so what you type travels over the internet. ${name} runs the model on your Mac. Your words stay with you, and after the download it works without a connection. There’s no account.`,
      },
      {
        q: 'What if I want a different model?',
        a: 'Open Manage Models and download another. It can arrive in the background, then the chat switches to it. Removing a model deletes its files after you confirm. Your chats are kept.',
      },
      {
        q: 'Can I use it without switching apps?',
        a: `Yes. Select text in Mail, Safari or any other app and choose Services ▸ Ask Witlet or Summarise with Witlet. Or press Control-Option-Command-Space from anywhere. A small panel opens over the app you’re in. Nothing in it is saved unless you choose Continue in ${name}.`,
      },
      {
        q: 'Can it answer from my own files?',
        a: 'Yes. Attach up to three documents to a message, or add whole folders to the Library in Settings and ask across all of them. It reads PDFs, Word files, spreadsheets, text, code and the words in pictures. Answers show which file and page they came from. Your files are never changed or uploaded.',
      },
      {
        q: 'Does it record my meetings?',
        a: `Only when you start a recording. ${name} listens through the microphone, turns the speech into text on your Mac, and writes notes when you stop. It can’t hear the sound other apps play, so on a call, use your speakers. Tell people before you record them. The rules differ from place to place.`,
      },
      {
        q: 'Do you collect my data?',
        a: `There’s no account and no analytics. Conversations, files, pictures, recordings and dictation stay on your Mac. We receive something only if you send a report in Help & Support, and you can review what goes with it first. The privacy policy has the full account.`,
      },
    ],
  },

  download: {
    eyebrow: 'Get the app',
    title: `${name} is on the ${mobile ? '' : 'Mac '}App Store.`,
    text: `Free, from ${config.companyName}. No account to create. After one model download, the chat works offline.${mobile ? ' One app for Mac, iPhone and iPad.' : ''}`,
    points: [
      `Needs a Mac with ${req.chip}, running ${req.os}.`,
      `${req.minMemory} of memory runs small models. ${req.recommendedMemory} or more is more comfortable.`,
      ...(mobile ? [`Or an iPhone or iPad with ${req.mobileOs}.`] : []),
      'Setup is five steps. The download is the part that takes a while.',
    ],
    storeCta: mobile ? 'View on the App Store' : 'View on the Mac App Store',
    storeFallback: `Search the Mac App Store for ${config.appStoreName} by ${config.companyName}.`,
    support: 'Questions first? Read the support page.',
  },

  footer: {
    tagline: 'Private AI for the Mac you already own.',
    links: [
      { key: 'guides', label: 'Guides' },
      { key: 'privacy', label: 'Privacy policy' },
      { key: 'terms', label: 'Terms of use' },
      { key: 'support', label: 'Support' },
    ],
    copyright: `© ${config.copyrightYear} ${config.companyName}`,
    trademark: 'Mac, macOS, iPhone, iPad, Siri and Spotlight are trademarks of Apple Inc.',
  },

  pages: {
    privacy: {
      path: config.links.privacy,
      metaTitle: `Privacy policy — ${name}`,
      metaDescription: `What ${name} does with your information: chats, files, pictures and recordings stay on your device. No account and no analytics.`,
      eyebrow: 'Privacy policy',
      title: `How ${name} handles your information`,
      updated: `Last updated ${config.policyUpdated}`,
      sections: [
        {
          heading: 'The short version',
          paragraphs: [
            `${name} is an app for Mac, iPhone and iPad from ${config.companyName}. It downloads an AI model, then runs that model on your device. Your chats stay on that device. There is no account, no advertising, no analytics and no tracking.`,
            'We receive information from the app only when you use Help & Support, and only what is described under that heading below.',
            'This policy covers the Mac, iPhone and iPad apps and this website. Some features are only on the Mac, or only in newer versions.',
          ],
        },
        {
          heading: 'What stays on your device',
          paragraphs: ['These stay in the app’s own storage on your device. We don’t receive them or sync them:'],
          list: [
            'Your chats, projects and assistants, including pictures you attached. Pictures are shrunk before they’re saved with the chat.',
            'The text read from documents, photos and scans you attached. The chat keeps the text, not the original file.',
            'On the Mac, meeting recordings with their transcripts and notes, and the Library’s index of the folders you add. The app never changes the files in those folders.',
            'Your settings, how far you got in setup, and the model licences you accepted.',
            'The models you downloaded, including any for speech.',
          ],
        },
        {
          heading: 'Camera, photos and files',
          paragraphs: [
            `${name} gets only the photos and files you choose, and on the Mac, the folders you add to the Library. On iPhone and iPad, it uses the camera only when you take a photo or scan a document to attach. All of it is read on your device and is not sent to us.`,
          ],
        },
        {
          heading: 'Your voice',
          paragraphs: [
            'Dictation, voice chat and, on the Mac, Meetings use the microphone only while you use them. Your speech is turned into text on your device. From version 1.3, a speech model for the language you choose does this, and you download it once. Before version 1.3, Apple’s on-device speech recognition does it, or a speech model if you choose to download one. If speech isn’t available in your language, the app says so and does not send the audio anywhere.',
            'Dictation and voice chat keep no recording. Meetings keeps its recording on your Mac until you delete it.',
            'The first time, your device asks you to allow the microphone and, before version 1.3, speech recognition. You can turn either off in your device’s settings.',
          ],
        },
        {
          heading: 'Using it from other apps on the Mac',
          paragraphs: [
            `When you choose Ask ${name}, Summarise with ${name} or Ask ${name} About Files, or use its actions in Shortcuts, macOS hands the text or files to ${name} on your Mac. They are read there and not sent to us. The Quick Ask panel isn’t saved unless you choose Continue in ${name}.`,
            'If you turn on the local server in Settings ▸ Developer, other apps on the same Mac can use your models. It accepts connections only from that Mac and is off unless you turn it on. What those apps do with the answers is up to them.',
          ],
        },
        {
          heading: 'When the app uses the network',
          paragraphs: ['Chatting doesn’t use the network. The app connects to the internet for these things:'],
          list: [
            'Downloading models. Models you choose, including optional search and speech models, come from Hugging Face. We add no account and no information about you. Hugging Face can see an ordinary download request, including your IP address and the file asked for, and handles it under its own privacy policy.',
            `The list of models. At most once a day, the app gets a small signed list from ${config.siteUrl.replace('https://', '')}. The request has no cookies and nothing about you or your device beyond what any web request shows, such as your IP address.`,
            'Help & Support, when you use it, and reply notifications if you allow them.',
          ],
        },
        {
          heading: 'Help & Support',
          paragraphs: [
            'Help & Support lets you report a problem and read our replies. Nothing is sent to our support service until you open Report a problem or My tickets. When you first open either one, the app registers with the service and gets a random ID and a secret key, so that only you can see your reports. The key is kept in your device’s keychain. The ID isn’t an advertising ID and isn’t used to track you.',
            'When you send a report, we receive:',
          ],
          list: [
            'The category, subject and description you write, and any replies.',
            'The app version, system version, type of device and app language.',
            'One picture, if you choose to add one. It is sent without its location or camera details.',
            'Diagnostics, if you choose to include them. You can review them first. They are recent app events, such as screens opened, actions, error codes and timings, and a short crash summary if there is one. They don’t include your chats, file names or anything you typed in a chat.',
          ],
        },
        {
          heading: 'How we use reports',
          paragraphs: [
            'We use this information only to answer your report, fix problems and protect the support service from abuse. We don’t sell it or use it for advertising. We don’t ask for your name or email address. Please don’t put private information in a report unless we need it to help you.',
            'If you allow notifications after sending a report, the app gives our support service your device’s notification address, so Apple can deliver a notice when we reply. The notice has the report’s reference, not the text of the reply. If you turn notifications off, the app asks our service to delete the address the next time you open it.',
          ],
        },
        {
          heading: 'Your choices',
          paragraphs: ['Both of these are in Settings ▸ General:'],
          list: [
            `Delete All Data deletes the chats, models and settings ${name} saved on your device, and any reports you haven’t sent. It offers to export your chats first. It doesn’t delete reports you already sent.`,
            'Reset Support Identity unlinks your device from the reports you sent and deletes your notification address from our service. You will no longer see those reports in the app.',
          ],
        },
        {
          heading: 'Sharing and exporting',
          paragraphs: [
            `${name} shares or exports a chat, meeting or assistant only when you ask it to. It goes where you choose, and what happens next is up to the app or person you send it to. We don’t receive it.`,
          ],
        },
        {
          heading: 'Links in the app',
          paragraphs: [
            `The privacy policy, terms of use, support and model licence links open in your browser. Share ${name} shares its App Store page, and Rate opens the App Store. The App Store may also show its own rating request in the app. We don’t receive anything about you from these.`,
          ],
        },
        {
          heading: 'This website',
          paragraphs: [
            `${config.siteUrl.replace('https://', '')} is a static site. It has no accounts, analytics or cookies set by us. Your browser makes ordinary requests for the pages, which the company hosting the site can see. The site also hosts the public list of models, which is the same for everyone.`,
          ],
        },
        {
          heading: 'Children',
          paragraphs: [
            `${name} is not made for children under 13, and we don’t knowingly collect personal information from children.`,
          ],
        },
        {
          heading: 'Changes',
          paragraphs: ['If this policy changes, we will change the date at the top of this page.'],
        },
        {
          heading: 'Contact',
          paragraphs: [
            `For questions about privacy, or about a report you sent, write to us in the app: Help ▸ Contact Support. ${config.companyName} is responsible for ${name}, not Apple.`,
          ],
        },
      ],
    },

    terms: {
      path: config.links.terms,
      metaTitle: `Terms of use — ${name}`,
      metaDescription: `The user agreement for ${name} on Mac, iPhone and iPad and for this website. Your chats stay on your device. Answers can be wrong.`,
      eyebrow: 'Terms of use',
      title: `The agreement for using ${name}`,
      updated: `Last updated ${config.policyUpdated}`,
      sections: [
        {
          heading: 'Who this is between',
          paragraphs: [
            `These terms are the user agreement between you and ${config.companyName} for the ${name} app and for this website. By downloading the app or using the site, you agree to them.`,
            'If you got the app from the App Store, you also agree to Apple’s Licensed Application End User License Agreement. Where that license and these terms disagree about the store copy, Apple’s license wins. Apple is not responsible for the app, its content, or support. Those are our responsibility.',
          ],
        },
        {
          heading: 'What you get',
          paragraphs: [
            `${name} checks your Mac, iPhone or iPad, helps you choose an AI model, downloads that model, and runs it on that device. After the download, chat works without a connection.`,
            'There is no account. We don’t promise a particular model will always be available to download, or that a future version of the app will offer the same list.',
          ],
        },
        {
          heading: 'Your chats stay yours',
          paragraphs: [
            'Conversations, the text of attached documents, attached pictures, meeting recordings and notes, and dictated text are stored on your device, not by us. You are responsible for them, including anything confidential you type, and for your own backups. Export All Chats can save a copy. Removing the app, or removing its data, can delete them.',
            'When you share or export a chat, the file or message goes where you send it. Once it leaves the app, it is up to you and the app you shared it with.',
            'Dictation and voice chat turn speech into text on your device and do not send audio anywhere. Pictures you attach are prepared on your device and saved with the chat.',
          ],
        },
        {
          heading: 'The models',
          paragraphs: [
            'The AI models are made by other people. Each one has its own license, linked from the model list. Some, such as Llama and Gemma models, ask you to accept their license and acceptable use policy before they download. Downloading and using a model means you follow that license. We don’t give you extra rights to the model files.',
            'A model can use a lot of disk space and memory. The app refuses to load one that doesn’t fit, but you still choose what to download, and you can remove a model when you want the space back.',
          ],
        },
        {
          heading: 'Answers can be wrong',
          paragraphs: [
            'Answers come from a model running on your device. They can be wrong, incomplete, or unsuitable. Check anything important. The app is not a lawyer, a doctor, a financial adviser, or a substitute for your own judgment, and it isn’t an official source for exams, contracts, or professional work.',
          ],
        },
        {
          heading: 'Recording other people',
          paragraphs: [
            'Meetings records only when you start it. Many places require you to tell people, or get their consent, before you record them. That is your responsibility.',
          ],
        },
        {
          heading: 'Acceptable use',
          paragraphs: [
            'Don’t use the app or the website to break the law, to harm someone, or to get around a model’s license. Don’t interfere with the site or with the signed model list it hosts.',
            'The app is for you. Don’t resell it or present it as your own product.',
          ],
        },
        {
          heading: 'The website',
          paragraphs: [
            'The pages on this site describe the app. Illustrations, including the memory examples, are examples. The app measures your actual device. We can change or remove pages, including these terms, and the date at the top will change when these terms change.',
          ],
        },
        {
          heading: 'No warranty, and a limit on liability',
          paragraphs: [
            'The app, the models it downloads, and this website are provided as they are. We don’t warrant that answers will be accurate, that a download will always succeed, or that the app will suit a particular purpose.',
            'Nothing in these terms takes away rights you have under the law where you live, including rights that can’t legally be limited. Where the law allows a limit, Qbatch is not liable for lost chats, lost time, lost data, or decisions you make from an answer.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: [
            'Support for the app is on the support page. If you are old enough to agree to a contract where you live, you can agree to these terms yourself. If you are not, a parent or guardian should agree for you.',
          ],
        },
      ],
    },

    support: {
      path: config.links.support,
      metaTitle: `Support — ${name}`,
      metaDescription: `Answers for ${name} on Mac, iPhone and iPad: setup, offline chat, voice, documents, the Library, meetings, exporting, models and privacy.`,
      eyebrow: 'Support',
      title: `Help with ${name}`,
      updated: `Last updated ${config.policyUpdated}`,
      intro: `Short answers for setup, everyday chat, and privacy. To reach us, open ${name} and choose Help ▸ Contact Support, or Settings ▸ About on iPhone and iPad.`,
      contactTitle: 'Still stuck?',
      contactText:
        'Tell us which device and system version you are on, what you expected to happen, and the words on the screen if there are any. Your chats are not included unless you choose to describe them.',
      items: [
        {
          q: 'Is it really offline?',
          a: `After the model is downloaded, chat runs on your Mac, including in airplane mode. Once a day, if you are online, the app may fetch a small signed list of models from ${config.siteUrl.replace('https://', '')}. That request sends nothing about you or your Mac. Model files download from Hugging Face, pinned to a fixed version and checked before they are kept. Help & Support goes online once you open it to report a problem or read replies.`,
        },
        {
          q: 'How do I report a problem?',
          a: `Choose Help ▸ Contact Support, or Settings ▸ About ▸ Contact Support. Describe what happened, and add a picture if it helps. You can include a short list of what ${name} was doing, and review it first. It never has your chats, documents or anything you typed in a chat. Replies appear under My tickets in the same window. No email address is needed.`,
        },
        {
          q: 'Which devices work?',
          a: `A Mac with ${req.chip}, running ${req.os}. Intel Macs are not supported. ${req.minMemory} of memory is enough for small models. ${req.recommendedMemory} or more is more comfortable, especially for longer chats and for code or summaries. Or an iPhone or iPad with ${req.mobileOs}. Setup says so if the device doesn’t have enough memory for a model.`,
        },
        {
          q: 'What is different on iPhone and iPad?',
          a: `Chat, assistants, projects, pictures, documents, exporting, dictation and Voice Mode work there too. On iPhone, swipe across the chat or tap the menu button to open your chats, and tap outside the message box to close the keyboard. Tap the microphone to dictate, or hold it and let go when you’re done: slide left to cancel, or right to carry on hands-free. The paperclip adds photos, scans and files, but not Word files. The Library, meetings, Quick Ask, Shortcuts and the local server are only on the Mac.`,
        },
        {
          q: 'What are the five setup steps?',
          a: 'Welcome, Your Mac, Your task, Choose a model, then Download. Setup shows once. After the download finishes, the app opens on the chat. You can run setup again from the app menu (Start Setup Again). It asks first.',
        },
        {
          q: 'How do I choose a model?',
          a: 'The list shows every model the app knows, with a fit (Excellent fit, Good fit, Poor fit, or Won’t run) and a writing speed in plain words, such as Faster than you read or About reading speed. Recommended models for your Mac and your job are starred. Technical details, the names and the numbers, stay hidden until you turn them on.',
        },
        {
          q: 'How big is the download, and can I stop it?',
          a: 'The size is shown before the download starts. Setup downloads only the model you picked. You can quit and come back: it carries on where it stopped. A model that fails its check is not kept.',
        },
        {
          q: 'What if I want a different model later?',
          a: 'Use Manage Models in the model menu, or File ▸ Manage Models. A new model downloads in the background while you keep chatting, then the chat can switch to it. Only one model is loaded at a time. Llama and Gemma models ask you to accept their license first, once per license. To free space, remove a model and confirm. Its files are deleted and the app forgets it. Your chats stay. If it was the model you were using, the chat moves back to the previous one.',
        },
        {
          q: 'Will a model freeze my Mac?',
          a: 'The app will not load a model that needs more memory than macOS will give it, or more than is free right now. You get a plain message instead of a frozen Mac. A model rated Won’t run is one the app will not load. Closing other apps can free enough memory for a tight fit.',
        },
        {
          q: 'Do I need to know anything technical?',
          a: 'No. Pick a job, pick a model from the plain description, and chat. Open Technical details only if you want the specifications. Window ▸ Models (Shift-Command-M) opens the same list at any time.',
        },
        {
          q: 'How do I dictate?',
          a: `Click the microphone in the message box, or press Shift-Command-D. The first time, choose the language you speak: it downloads once, ${spoken.download}. Words appear at the cursor as you talk, and you can type at the same time. Click Stop or press Return to keep them, or press Escape to take them out. They are not sent until you send the message. Double-click or right-click the microphone to choose another microphone, change the language, or record only while you hold the button. Recognition runs on your Mac only. If the microphone is off for ${name}, the message box tells you and can open System Settings.`,
        },
        {
          q: 'Which languages can I speak?',
          a: `${spoken.languages} languages and variants, for dictation, Voice Mode and meetings. ${name} never guesses: you choose one, and it downloads once, ${spoken.download}. Change it where you speak, or in Settings ▸ Voice, which also lists the downloaded languages and deletes them. Meetings has its own language. Speech isn’t available in Tagalog or Haitian Creole, but typing is.`,
        },
        {
          q: 'How do I start a voice chat?',
          a: `Press the waveform button in the message box, or on a Mac choose Chat ▸ Start Voice Chat (Control-Command-V). Talk, and pause when you’re done: ${name} sends what you said and reads the answer aloud. Talk over it to cut in. After about 30 seconds of silence it pauses and turns the microphone off. Everything said is in the chat as text, and no recording is kept. Choose the voice and how fast it talks in Settings ▸ Voice.`,
        },
        {
          q: 'Can it look at pictures?',
          a: 'Yes. Attach them with the paperclip (Shift-Command-A), or paste or drop them onto the message box. A model that can see takes up to four a message. They are shrunk on your Mac and saved with that chat. With a text-only model, the words in the picture are read into text on your Mac instead, up to three pictures a message.',
        },
        {
          q: 'Can it turn a picture of a table into a spreadsheet?',
          a: 'Yes. Control-click the picture in a chat and choose Extract Table, or choose File ▸ Extract Table from Picture. The table opens as a grid beside the picture, with the cells it was unsure of tinted. Fix anything that needs it, then copy it or save it as CSV or Excel.',
        },
        {
          q: 'How do I search or ask my own folders?',
          a: `Open ${name} ▸ Settings ▸ Library and add a folder. ${name} indexes the text of its files on your Mac: PDFs, Word, RTF, text, Markdown, code, HTML, spreadsheets, and the words in pictures. File ▸ Search Library (Shift-Command-F) finds words as you type. To ask instead, click the books button in the message box and choose My Library or one folder. Answers list their sources, and clicking one opens the passage. When nothing matches, ${name} says so. Your files are never changed.`,
        },
        {
          q: 'How do I record a meeting?',
          a: `Choose File ▸ New Recording (Control-Command-R). Set the language with the button beside New Recording before you start. Words show as they are heard. When you stop, the model writes a summary, key points, decisions, action items and open questions, each with the time it was said. Click a time to play the recording from there. Export the notes as Markdown, PDF or plain text. ${name} records the microphone only, not the sound other apps play, so use your speakers on a call. Recording people may need their consent where you are.`,
        },
        {
          q: 'Can I hand it a PDF or a Word file?',
          a: `Yes. Click the paperclip in the message box (Shift-Command-A), drop files on it, or copy them in the Finder and paste. ${name} reads PDFs (scanned pages too, with text recognition on your Mac), Word, RTF, HTML, Markdown, plain text and code, and Excel, CSV and TSV spreadsheets. It turns them into text on your Mac, so this works with every model. A message can carry up to three documents of up to 25 MB each. Numbers files and the older .xls format can’t be read: export them as Excel or CSV first. Nothing is uploaded.`,
        },
        {
          q: 'What can I do in the chat?',
          a: 'Several chats, with search (Command-F), rename, and delete. Command-K opens the command palette. Command-slash lists every shortcut. Return sends, Shift-Return starts a new line, Command-period stops an answer, Command-R regenerates, and Shift-Command-C copies the last answer. Command-plus and Command-minus make the text bigger or smaller. Answers use formatted text, and code is highlighted. A small meter shows how full the conversation is. Answers can be wrong. Check anything important.',
        },
        {
          q: 'How do I pin or archive a chat?',
          a: 'Control-click a chat in the sidebar, or use its ⋯ menu or the Chat menu. Pin (Control-Command-P) keeps it in Pinned at the top of the sidebar. Archive (Control-Command-A) moves it into the folded Archived section at the bottom without deleting it. Command-Z in the chat list undoes either. Search still finds archived chats, and a new message brings one back.',
        },
        {
          q: 'How do I ask from another app?',
          a: `Select text in any app, Control-click it and choose Services ▸ Ask ${name} or Summarise with ${name}. In the Finder, select files and choose Ask ${name} About Files. Or press Control-Option-Command-Space from anywhere, even over full-screen apps. A small panel opens with quick actions: Summarise, Explain, Key points and Draft a reply. Nothing in the panel is saved unless you choose Continue in ${name}. Change or turn off the shortcut in ${name} ▸ Settings ▸ Quick Ask. No extra permissions are needed.`,
        },
        {
          q: `Does ${name} work with Shortcuts and Siri?`,
          a: `Yes. ${name}’s actions are listed under ${name} in the Shortcuts app: ask a question, run a quick action on some text, ask about files, open Quick Ask, or start a new chat or a recording. Try “Ask ${name}” in Spotlight or with Siri. Answers are written on your Mac.`,
        },
        {
          q: 'Can I make my own assistant?',
          a: 'Yes, in Settings ▸ Assistants. Give it a name, an icon and instructions. Share sends it to someone as a small file with only those three things in it. When someone sends you one, open the file and you can read it before you add it.',
        },
        {
          q: 'Can other apps use my models?',
          a: 'Developers can turn on a local server in Settings ▸ Developer. Editors and scripts on the same Mac can then use the models you downloaded, through the OpenAI API format. It is off by default and accepts connections from this Mac only.',
        },
        {
          q: 'Can I save or share a chat?',
          a: 'Yes. Use Share or Export in a chat’s menu in the sidebar, the Share button in the chat’s toolbar, or Chat ▸ Export Chat. Choose plain text, Markdown or PDF. Shift-Command-E exports as Markdown. To keep a copy of everything, choose File ▸ Export All Chats. It saves every chat, with its pictures and the text of its documents, in one file.',
        },
        {
          q: 'Where are my chats kept?',
          a: 'On this Mac, inside the app. They are not uploaded and not synced by us. Deleting a chat removes it from the app. Settings ▸ General ▸ Delete All Data deletes every chat, meeting, downloaded model and setting at once. It offers to export your chats first.',
        },
        {
          q: 'Do you collect my data?',
          a: 'There is no account and no analytics. Chats, files, pictures, recordings, text you send from other apps and dictation audio stay on your Mac. We receive something only when you use Help & Support. The privacy policy lists exactly what.',
        },
        {
          q: 'How is this different from an online chatbot?',
          a: `An online chatbot runs on someone else’s computers, so what you type leaves your Mac. ${name} runs the model locally. After the download it works with no connection, and there is no account.`,
        },
        {
          q: 'The app won’t get past setup. What should I check?',
          a: 'You need Apple silicon and macOS 14 or later, enough free disk space for the model you picked, and a connection for that first download. If a download stops, open the app again. It resumes. If the model files are removed later, the chat offers to download that model again instead of starting setup over.',
        },
      ],
    },
  },
};
