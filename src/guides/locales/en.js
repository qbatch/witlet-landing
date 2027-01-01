/**
 * English words for the guide pages. The other files in this folder have the same keys.
 *
 * Rules for every language:
 * - {slots} are filled by src/guides/pages.js. Keep each one exactly once where it appears here.
 * - Names of menus, buttons and ratings are the Mac app's own words in that language
 *   (Localizable.xcstrings in the app repo), so a page matches what people see on screen.
 * - Say only what the app does. Limits, shortcuts and file types are fixed in facts.js.
 */
export default {
  code: 'en',
  name: 'English',
  /** BCP 47 tag for <html lang>, hreflang and number formatting. */
  tag: 'en',
  /** Mac App Store storefront for download links. Empty uses the address without a country. */
  store: 'us',

  units: {
    gb: '{n} GB',
    mb: '{n} MB',
    billion: '{n} billion',
    tokens: '{n} tokens',
    bits: '{n}-bit',
  },

  fit: {
    excellent: 'Excellent fit',
    good: 'Good fit',
    poor: 'Poor fit',
    wontRun: 'Won’t run',
  },

  style: { A: 'Quick and light', B: 'Balanced', C: 'Most thorough' },

  chrome: {
    skipLink: 'Skip to content',
    homeLabel: 'Witlet home',
    home: 'Home',
    guides: 'Guides',
    privacy: 'Privacy',
    support: 'Support',
    privacyPolicy: 'Privacy policy',
    terms: 'Terms of use',
    englishOnly: 'in English',
    cta: 'Get the app',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    mainNav: 'Main',
    breadcrumbs: 'You are here',
    languages: 'This page in other languages',
    tagline: 'Private AI for the Mac you already own.',
    trademark: 'Mac, macOS, iPhone and iPad are trademarks of Apple Inc.',
    factsTitle: 'The facts',
    howTitle: 'How to do it in Witlet',
    faqTitle: 'Questions and answers',
    relatedTitle: 'Related guides',
    allGuides: 'All guides',
    checked: 'Facts checked against the Witlet catalog on {date}.',
    getTitle: 'Get Witlet',
    getText:
      'Free to download on the App Store. Needs a Mac with Apple silicon (M1 or newer) running macOS 14 Sonoma or later, or an iPhone or iPad with iOS or iPadOS 17 or later. No account to create.',
    storeCta: 'View on the App Store',
    wrongNote: 'Answers come from a model running on your device. They can be wrong, so check anything important.',
  },

  notFound: {
    metaTitle: 'Page not found — Witlet',
    description: 'This page does not exist. Go to the Witlet home page or the list of guides.',
    title: 'This page isn’t here',
    text: 'The address may be mistyped, or the page may have moved.',
    home: 'Go to the home page',
    guides: 'See all guides',
  },

  home: {
    metaTitle: 'Witlet — private, offline AI chat for your Mac',
    description:
      'Witlet checks your Mac, shows which AI models fit, and sets one up. Chat offline, ask about PDFs and other documents, dictate, and ask from any app.',
    eyebrow: 'For Mac, iPhone and iPad',
    title: 'Private AI that runs on the Mac you already own',
    subtitle:
      'Witlet checks your Mac, shows which AI models fit the job you want, and sets one up. After one download, chat works offline, and what you type stays on your Mac.',
    pointsTitle: 'What Witlet does',
    points: [
      {
        title: 'Chooses a model that fits',
        text: 'Every model is rated for your Mac in plain words, from Excellent fit down to Won’t run, before you download anything.',
      },
      {
        title: 'Works offline',
        text: 'The model runs on your Mac. Turn on airplane mode and keep chatting.',
      },
      {
        title: 'Reads your documents',
        text: 'Attach PDFs, Word files, spreadsheets and more. They are read on your Mac, and answers point to the page they come from.',
      },
      {
        title: 'Finds answers in your files',
        text: 'Add folders to the Library and ask across all of them. Each answer shows the file and the place it came from.',
      },
      {
        title: 'Takes meeting notes',
        text: 'Record a meeting on your Mac. When you stop, Witlet writes a summary, decisions and action items.',
      },
      {
        title: 'Answers from any app',
        text: 'Select text and choose Ask Witlet from the Services menu, or press Control-Option-Command-Space.',
      },
      {
        title: 'Listens and looks',
        text: 'Dictate a message on your Mac. With a model that can see, attach up to four pictures.',
      },
      {
        title: 'Keeps chats yours',
        text: 'No account. Chats stay on your Mac, and you can export them as plain text, Markdown or PDF.',
      },
    ],
    needsTitle: 'What you need',
    needs: [
      'A Mac with Apple silicon (M1 or newer).',
      'macOS 14 Sonoma or later.',
      '8 GB of memory runs small models. 16 GB or more is more comfortable.',
      'Or an iPhone or iPad with iOS or iPadOS 17 or later.',
    ],
    guidesTitle: 'Guides',
    guidesText: 'Facts and steps for each model, Mac memory size, task, document type and feature.',
    guidesCta: 'See all guides',
    fullSite: 'The full Witlet site, with the privacy policy, terms and support answers, is in English.',
    fullSiteCta: 'Open the English site',
  },

  directory: {
    metaTitle: 'Witlet guides: models, Macs, documents and features',
    description:
      'Every Witlet guide in one list: AI models you can run on a Mac, what fits each memory size, tasks, document types and features, with facts and steps.',
    title: 'Witlet guides',
    intro:
      'Each guide starts with the facts, then shows how to do it in Witlet, then answers common questions. Model facts come from the catalog the app itself uses.',
    sections: {
      models: { title: 'AI models', text: 'What each model needs and which Macs it fits.' },
      memory: { title: 'By Mac memory', text: 'What a Mac with 8, 16, 24, 32 or 64 GB can run.' },
      use: { title: 'Tasks', text: 'The six assistants built into Witlet.' },
      documents: { title: 'Documents', text: 'The file types Witlet reads on your Mac.' },
      features: { title: 'Features', text: 'What else the app does, and how.' },
    },
  },

  model: {
    metaTitle: 'Run {name} on a Mac, offline — Witlet',
    description:
      '{name} in Witlet for Mac: {size} to download, about {memory} of memory while running. Which Macs it fits and how to set it up.',
    title: 'Run {name} on your Mac, offline',
    intro:
      '{name} is one of the AI models Witlet can download and run on a Mac with Apple silicon. After the download it answers without an internet connection, and what you type stays on your Mac.',
    introVision: 'It can look at pictures as well as read text.',
    listLabel: '{name}: {size} download',
    rows: {
      model: 'Model',
      type: 'Type',
      size: 'Download size',
      memory: 'Memory while running',
      parameters: 'Parameters',
      bits: 'Bits per weight',
      context: 'Longest conversation',
      licence: 'Licence',
      source: 'Files come from',
      picks: 'Starred by Witlet for',
    },
    typeText: 'Text only',
    typeVision: 'Text and images',
    memoryValue: 'About {memory}, estimated for a long everyday conversation',
    parametersActive: '{total}, of which {active} are used at a time',
    licenceAccept: 'Witlet asks you to accept it, and its acceptable use policy, before the download.',
    sourceValue: 'Hugging Face, pinned to a fixed version and checked after download',
    picksValue: 'Macs with {sizes} of memory',
    picksNone: 'Not one of the starred picks. It is in the full model list.',
    fitTitle: 'Which Macs can run {name}?',
    fitIntro:
      'These ratings use Witlet’s own memory formula for a typical Mac of each size. The app measures your actual Mac, and it can lower a rating when little memory is free or the chip would write slower than you read.',
    fitColumns: { memory: 'Memory in the Mac', fit: 'Fit by memory' },
    fitRow: 'A Mac with {n} GB',
    howTitle: 'How to run {name} in Witlet',
    steps: [
      'Get Witlet from the Mac App Store and open it. Setup checks your Mac’s chip, memory and storage.',
      'Choose the kind of help you want. In the model list, turn on Technical Details so the real model names show.',
      'Choose {name} and start the download ({size}). Witlet checks the files when they arrive.',
      'When the download is done, the chat opens. It works offline from then on.',
      'Already using Witlet? Open Window ▸ Models (Shift-Command-M), find {name} and download it. It arrives in the background while you keep chatting.',
    ],
    faq: {
      memoryQ: 'How much memory does {name} need?',
      memoryA:
        'Witlet estimates about {memory} while it runs a long everyday conversation. On a typical Mac it first reaches Good fit or better with {n} GB of memory.',
      sizeQ: 'How big is the {name} download?',
      sizeA:
        '{size}. Witlet shows the size before anything starts, checks the files when they arrive, and carries on where it stopped if the download is interrupted.',
      picturesQ: 'Can {name} look at pictures?',
      picturesYes:
        'Yes. Attach, paste or drop up to four pictures a message. They are shrunk on your Mac and saved with the chat.',
      picturesNo:
        'No. It reads and writes text only. It can still answer questions about documents, because Witlet turns PDFs, Word files and spreadsheets into text on your Mac. For pictures, choose a model marked Text and images.',
      offlineQ: 'Does {name} work without internet?',
      offlineA:
        'Yes, after the download. The model runs on your Mac, so the chat keeps working in airplane mode.',
    },
  },

  memory: {
    metaTitle: 'AI models that run on a {n} GB Mac, offline — Witlet',
    description:
      'What a Mac with {n} GB of memory can run offline: the three models Witlet stars for it, their download sizes, and how every model in the catalog fits.',
    title: 'AI models for a Mac with {n} GB of memory',
    intro:
      'On a Mac with {n} GB of memory, Witlet plans for about {reserved} to stay with macOS and everyday apps. What is left decides which AI models run well. Below are the three models Witlet stars for this size, then every model it offers.',
    listLabel: 'Macs with {n} GB of memory',
    rows: {
      memory: 'Memory in the Mac',
      reserved: 'Kept for macOS and apps',
      limit: 'Most a model can use',
      picks: 'Starred models',
    },
    about: 'About {value}',
    picksTitle: 'The three starred models',
    picksColumns: { option: 'Pick', model: 'Model', size: 'Download', memory: 'Memory while running', fit: 'Fit by memory' },
    allTitle: 'Every model on a {n} GB Mac',
    allIntro:
      'Ratings use Witlet’s own memory formula for a typical Mac of this size. The app measures your actual Mac, and it can lower a rating when little memory is free or the chip would write slower than you read.',
    allColumns: { model: 'Model', type: 'Type', size: 'Download', fit: 'Fit by memory' },
    steps: [
      'Not sure how much memory your Mac has? Open the Apple menu and choose About This Mac.',
      'Open Witlet. Setup reads the chip, memory and storage, then says in one sentence what this Mac can run.',
      'Choose the kind of help you want, then one of the starred models, and download it.',
      'Chat offline. To add or remove a model later, open Window ▸ Models (Shift-Command-M).',
    ],
    faq: {
      pickQ: 'Which AI model should I choose on a {n} GB Mac?',
      pickA:
        'Witlet stars three. The quick and light pick is {a}, the balanced one is {b}, and the most thorough is {c}. In the app they are described in plain words, and their names show when Technical Details is on.',
      otherQ: 'My Mac has a different amount of memory. Which guide applies?',
      otherA:
        'Witlet plans for the largest of 8, 16, 24, 32 or 64 GB that your Mac has. An 18 GB Mac is planned as 16 GB, and a 96 GB Mac as 64 GB.',
      freezeQ: 'Can a model freeze a {n} GB Mac?',
      freezeA:
        'Witlet will not load a model that needs more memory than macOS will give it, or more than is free right now. You get a plain message instead. Closing other apps can free enough memory for a tight fit.',
      macsQ: 'Which Macs does Witlet support?',
      macsA:
        'Macs with Apple silicon (M1 or newer) running macOS 14 Sonoma or later. Intel Macs are not supported. 8 GB of memory is enough for small models, and 16 GB or more is more comfortable.',
    },
  },

  use: {
    rows: {
      assistant: 'Assistant in Witlet',
      purpose: 'What it is for',
      behaviour: 'How it answers',
      models: 'Works with',
      limits: 'Good to know',
    },
    modelsValue: 'Every model in Witlet. Documents can be attached with any of them.',
    steps: [
      'During setup, choose {label} at the step called Your task.',
      'Later, start a new chat, click the assistant button in the toolbar (Option-Command-A) and choose {label}.',
      'Type your message, or dictate it with Shift-Command-D. Attach a document with Shift-Command-A if the question is about one.',
      'From another app, select text, Control-click it and choose Services ▸ Ask Witlet.',
    ],
    items: {
      write: {
        label: 'Write and rewrite',
        metaTitle: 'Offline AI writing assistant for Mac — Witlet',
        description:
          'Write and rewrite emails, letters and posts with an AI model that runs on your Mac. Witlet works offline, and what you type stays on your Mac.',
        title: 'An offline writing assistant for your Mac',
        intro:
          'Write and rewrite is one of the six assistants built into Witlet. It helps with emails, letters and posts, and it runs on your Mac, so drafts stay there.',
        purpose: 'Emails, letters and posts, in your own voice',
        behaviour: 'It is told to be warm and clear, and to keep your meaning and your voice.',
        limits: 'A small model on an 8 GB Mac writes shorter, simpler text than a larger one on 16 GB or more.',
        faq: [
          {
            q: 'Is what I write sent anywhere?',
            a: 'No. The model runs on your Mac, and the chat is stored there. After the model download, writing works with no internet connection.',
          },
          {
            q: 'Will it keep my own voice?',
            a: 'The assistant is told to keep your meaning and your voice. Read the result before you send it. Answers can be wrong or sound unlike you.',
          },
          {
            q: 'Can I use it inside Mail or another app?',
            a: 'Yes. Select text in any app, Control-click it and choose Services ▸ Ask Witlet, or press Control-Option-Command-Space. The panel has a Draft a reply action.',
          },
        ],
      },
      summarise: {
        label: 'Summarise documents',
        metaTitle: 'Summarise documents offline on a Mac — Witlet',
        description:
          'Get the key points of long reports and articles from an AI model on your Mac. Witlet reads PDFs, Word files and spreadsheets without uploading them.',
        title: 'Summarise documents offline on your Mac',
        intro:
          'Summarise documents is one of the six assistants built into Witlet. Attach a report or an article and ask for the key points. The file is read on your Mac and is not uploaded.',
        purpose: 'The key points of long reports and articles',
        behaviour: 'It is told to summarise accurately and briefly, in plain language.',
        limits:
          'A long document is cut into parts, and only the parts that best match each question go to the model. On an 8 GB Mac, shorter documents work best.',
        faq: [
          {
            q: 'How long a document can it summarise?',
            a: 'A message can carry up to three documents of up to 25 MB each. A long document is cut into parts, and only the parts that best match your question are used, so ask about one topic at a time for a long file.',
          },
          {
            q: 'Which files can I attach?',
            a: 'PDFs, including scanned ones, Word, RTF, HTML, Markdown, plain text and code, and Excel, CSV and TSV spreadsheets. Numbers files and the older .xls format cannot be read.',
          },
          {
            q: 'Is the document uploaded?',
            a: 'No. Witlet turns it into text on your Mac. The chat keeps that text, not the file itself.',
          },
        ],
      },
      study: {
        label: 'Study and explain',
        metaTitle: 'Offline AI study helper for Mac — Witlet',
        description:
          'Get clear, step-by-step explanations of new topics from an AI model that runs on your Mac. Witlet works offline, so it helps when you have no signal.',
        title: 'An offline study helper for your Mac',
        intro:
          'Study and explain is one of the six assistants built into Witlet. Ask it to explain a topic step by step. It runs on your Mac, so it works with no signal.',
        purpose: 'Clear, step-by-step explanations of new topics',
        behaviour: 'It is told to be a patient tutor, to explain step by step and to check that you understood.',
        limits: 'Witlet is not an official source for exams. Check anything important against your course material.',
        faq: [
          {
            q: 'Can I study with no internet connection?',
            a: 'Yes. After the model download, the chat runs on your Mac, including in airplane mode.',
          },
          {
            q: 'Can I ask about my own notes or a textbook chapter?',
            a: 'Yes. Attach up to three documents a message, such as a PDF or a Word file. Answers point to the page or section they come from.',
          },
          {
            q: 'Can I trust the explanations?',
            a: 'Not blindly. Answers come from a model running on your Mac, and they can be wrong or incomplete. Check anything you will be tested on.',
          },
        ],
      },
      translate: {
        label: 'Translate',
        metaTitle: 'Translate text offline on a Mac with AI — Witlet',
        description:
          'Translate text with an AI model that runs on your Mac. Witlet works offline and sends nothing to a translation service.',
        title: 'Translate text offline on your Mac',
        intro:
          'Translate is one of the six assistants built into Witlet. Paste or dictate text and ask for it in another language. The model runs on your Mac, so the text is not sent to a translation service.',
        purpose: 'Natural translations between languages',
        behaviour: 'It is told to translate faithfully and naturally, and to keep names and numbers unchanged.',
        limits:
          'Which languages work well depends on the model you chose. Witlet does not list languages for each model, so try a short text first.',
        faq: [
          {
            q: 'Which languages can it translate?',
            a: 'That depends on the model. Witlet does not publish a list of languages for each model. Try a short text you can check, and switch to a larger model if the result is poor.',
          },
          {
            q: 'Is my text sent to a translation service?',
            a: 'No. The model runs on your Mac. After the download, translation works with no internet connection.',
          },
          {
            q: 'Can it translate a whole document?',
            a: 'You can attach a document and ask for parts of it in another language. A long document is cut into parts and only some are used for each question, so Witlet is not a tool for translating a full file page by page.',
          },
        ],
      },
      brainstorm: {
        label: 'Brainstorm and plan',
        metaTitle: 'Brainstorm and plan offline with AI on a Mac — Witlet',
        description:
          'Get ideas, names, outlines and plans from an AI model that runs on your Mac. Witlet works offline, and unfinished ideas stay on your Mac.',
        title: 'Brainstorm and plan offline on your Mac',
        intro:
          'Brainstorm and plan is one of the six assistants built into Witlet. Ask it for ideas, names, outlines or a plan. It runs on your Mac, so early ideas stay private.',
        purpose: 'Ideas, names, outlines and plans',
        behaviour: 'It is told to be a creative partner and to offer varied, practical ideas.',
        limits: 'The model knows nothing after its training and cannot look anything up online. Check facts, dates and prices yourself.',
        faq: [
          {
            q: 'Can it search the web for ideas?',
            a: 'No. Witlet does not browse the web. Ideas come from the model on your Mac, so check facts, dates and prices yourself.',
          },
          {
            q: 'Can I keep related chats together?',
            a: 'Yes. Put them in a project, a named folder in the sidebar. A project can have its own assistant for new chats.',
          },
          {
            q: 'Can I save a plan it wrote?',
            a: 'Yes. Export the chat as plain text, Markdown or PDF, or copy the last answer with Shift-Command-C.',
          },
        ],
      },
      code: {
        label: 'Help with code',
        metaTitle: 'Offline AI coding helper for Mac — Witlet',
        description:
          'Explain, fix and write code with an AI model that runs on your Mac. Witlet works offline, colours code in answers, and keeps your source on your Mac.',
        title: 'An offline coding helper for your Mac',
        intro:
          'Help with code is one of the six assistants built into Witlet. Paste code and ask it to explain, fix or write something. The model runs on your Mac, so your source is not sent anywhere.',
        purpose: 'Explain, fix and write code',
        behaviour: 'It is told to be careful, to explain fixes briefly and to show code.',
        limits:
          'On an 8 GB Mac it is fine for short snippets. 16 GB or more is better for bigger pieces of code. Witlet does not run or test code.',
        faq: [
          {
            q: 'Is my code sent to a server?',
            a: 'No. The model runs on your Mac, and the chat is stored there.',
          },
          {
            q: 'Can it read my source files?',
            a: 'Yes. Attach up to three files a message, of up to 25 MB each. Source code, JSON and log files are read as text.',
          },
          {
            q: 'Which programming languages does it know?',
            a: 'That depends on the model you chose. Witlet does not list languages for each model. Code in answers is coloured by language.',
          },
        ],
      },
    },
  },

  documents: {
    rows: {
      files: 'File types',
      perMessage: 'In one message',
      models: 'Works with',
      read: 'Where it is read',
      cites: 'Answers point to',
      kept: 'What the chat keeps',
      cannot: 'Cannot read',
    },
    perMessageValue: 'Up to {count} documents, {mb} MB each',
    modelsValue: 'Every model, not only ones that can see',
    readValue: 'On your Mac. Nothing is uploaded.',
    keptValue: 'The text it read, not the file',
    cites: { page: 'The page', section: 'The section', row: 'The sheet and row' },
    steps: [
      'Open a chat in Witlet.',
      'Click the paperclip in the message box (Shift-Command-A), drop the file on it, or copy the file in the Finder and paste.',
      'Ask your question. Follow-up questions keep using the document.',
      'From the Finder, you can also select files, Control-click and choose Services ▸ Ask Witlet About Files.',
    ],
    commonFaq: [
      {
        q: 'Is my file uploaded?',
        a: 'No. Witlet turns the file into text on your Mac, and the model that answers runs on your Mac too. The chat keeps the text, not the file.',
      },
      {
        q: 'How long can the document be?',
        a: 'A file can be up to 25 MB, and a message can carry up to three. A long document is cut into parts, and only the parts that best match each question go to the model. The context meter shows when that happens.',
      },
    ],
    items: {
      pdf: {
        label: 'PDF',
        metaTitle: 'Chat with a PDF offline on a Mac — Witlet',
        description:
          'Ask questions about a PDF with an AI model that runs on your Mac. Witlet reads it locally, uploads nothing, and points answers to the page.',
        title: 'Chat with a PDF offline on your Mac',
        intro:
          'Witlet reads a PDF on your Mac and lets you ask questions about it. The file is not uploaded, and answers point to the page they come from.',
        cannot: 'PDFs protected with a password. Remove the password, then attach the file again.',
        faq: [
          {
            q: 'Can it read a scanned PDF?',
            a: 'Yes. Scanned pages are read with text recognition on your Mac. If no words can be made out, Witlet says so.',
          },
          {
            q: 'Can it open a PDF with a password?',
            a: 'No. Remove the password first, then attach the file again.',
          },
        ],
      },
      'scanned-pdf': {
        label: 'Scanned PDF',
        metaTitle: 'Ask about a scanned PDF offline on a Mac — Witlet',
        description:
          'Witlet reads scanned PDF pages with text recognition on your Mac, then answers questions about them with a local AI model. Nothing is uploaded.',
        title: 'Ask questions about a scanned PDF, offline',
        intro:
          'A scanned PDF holds pictures of pages, not text. Witlet recognises the words on your Mac, then lets you ask questions about them. Nothing is sent to a recognition service.',
        cannot: 'Scans where no words can be made out, such as blank pages or pictures without writing. Witlet says so.',
        faq: [
          {
            q: 'Is the scan sent to a recognition service?',
            a: 'No. The words are recognised on your Mac.',
          },
          {
            q: 'Does it need a model that can see?',
            a: 'No. Scanned pages become text first, so this works with every model.',
          },
        ],
      },
      word: {
        label: 'Word',
        metaTitle: 'Chat with a Word document offline on a Mac — Witlet',
        description:
          'Ask questions about a Word file (.docx or .doc) with an AI model that runs on your Mac. Witlet reads it locally and points answers to the section.',
        title: 'Chat with a Word document offline on your Mac',
        intro:
          'Witlet reads Word files on your Mac, both .docx and the older .doc, and lets you ask questions about them. Word does not need to be installed for this, and the file is not uploaded.',
        cannot: 'Nothing listed for Word files. A file with no text to read is reported.',
        faq: [
          {
            q: 'Do I need Microsoft Word installed?',
            a: 'No. Witlet reads the file itself.',
          },
          {
            q: 'Does it change my document?',
            a: 'No. Witlet only reads the file. To use an answer, copy it and paste it into your document.',
          },
        ],
      },
      excel: {
        label: 'Excel',
        metaTitle: 'Ask about an Excel file offline on a Mac — Witlet',
        description:
          'Ask questions about an Excel workbook (.xlsx) with an AI model that runs on your Mac. Witlet reads each sheet as a table, so answers can point to a row.',
        title: 'Ask questions about an Excel file, offline',
        intro:
          'Witlet reads an Excel workbook (.xlsx) on your Mac, one table per sheet, and lets you ask questions about it. Answers can point to the sheet and row they come from.',
        cannot:
          'The older .xls format and Numbers files. Save an .xls file as .xlsx or CSV. In Numbers, choose File ▸ Export To ▸ Excel or CSV.',
        faq: [
          {
            q: 'Can it read .xls or Numbers files?',
            a: 'No. Save an .xls file as an Excel Workbook (.xlsx) or CSV. In Numbers, choose File ▸ Export To ▸ Excel or CSV, then attach that file.',
          },
          {
            q: 'Can it do the sums for me?',
            a: 'It can answer questions about the table, but a model can get arithmetic wrong. Check totals in your spreadsheet.',
          },
        ],
      },
      csv: {
        label: 'CSV',
        metaTitle: 'Ask about a CSV file offline on a Mac — Witlet',
        description:
          'Ask questions about a CSV or TSV file with an AI model that runs on your Mac. Witlet reads it as a table locally, and answers can point to a row.',
        title: 'Ask questions about a CSV file, offline',
        intro:
          'Witlet reads CSV and TSV files on your Mac as tables and lets you ask questions about them. Answers can point to the row they come from, and the file is not uploaded.',
        cannot: 'Nothing listed for CSV and TSV files. A file with no text to read is reported.',
        faq: [
          {
            q: 'Does it read tab-separated files too?',
            a: 'Yes. Both comma-separated (.csv) and tab-separated (.tsv) files are read as tables.',
          },
          {
            q: 'Can it do the sums for me?',
            a: 'It can answer questions about the table, but a model can get arithmetic wrong. Check totals in a spreadsheet.',
          },
        ],
      },
      markdown: {
        label: 'Markdown',
        metaTitle: 'Chat with Markdown notes offline on a Mac — Witlet',
        description:
          'Ask questions about Markdown files with an AI model that runs on your Mac. Witlet reads .md files locally and can export chats as Markdown too.',
        title: 'Chat with Markdown notes offline on your Mac',
        intro:
          'Witlet reads Markdown files (.md and .markdown) on your Mac and lets you ask questions about them. Answers are written in formatted text, and a chat can be exported as Markdown.',
        cannot: 'Nothing listed for Markdown files. A file with no text to read is reported.',
        faq: [
          {
            q: 'Can I get the answer back as Markdown?',
            a: 'Yes. Export the chat as Markdown with Shift-Command-E. The file has YAML front matter with the title, model and dates.',
          },
          {
            q: 'How many Markdown files can I attach?',
            a: 'Up to three a message, of up to 25 MB each.',
          },
        ],
      },
      text: {
        label: 'Plain text',
        metaTitle: 'Chat with a text or log file offline on a Mac — Witlet',
        description:
          'Ask questions about plain text and log files with an AI model that runs on your Mac. Witlet reads them locally, and nothing is uploaded.',
        title: 'Chat with a text or log file, offline',
        intro:
          'Witlet reads plain text and log files on your Mac and lets you ask questions about them. Nothing is uploaded, so a log with private details stays on your Mac.',
        cannot: 'Nothing listed for text files. A file with no text to read is reported.',
        faq: [
          {
            q: 'Can it read a very long log?',
            a: 'A file can be up to 25 MB. A long file is cut into parts, and only the parts that best match your question go to the model, so name the error or the time you are asking about.',
          },
          {
            q: 'Can I paste text without a file?',
            a: 'Yes. Paste it into the message box, or select it in another app and choose Services ▸ Ask Witlet.',
          },
        ],
      },
      code: {
        label: 'Code and JSON',
        metaTitle: 'Ask about code and JSON files offline on a Mac — Witlet',
        description:
          'Ask questions about source code and JSON files with an AI model that runs on your Mac. Witlet reads them locally, so your code is not sent anywhere.',
        title: 'Ask questions about code and JSON files, offline',
        intro:
          'Witlet reads source code and JSON files on your Mac as text and lets you ask questions about them. The model runs locally, so your code is not sent to a server.',
        cannot: 'Witlet reads code. It does not run or test it.',
        faq: [
          {
            q: 'How many files can I attach?',
            a: 'Up to three a message, of up to 25 MB each.',
          },
          {
            q: 'Is code in answers highlighted?',
            a: 'Yes. Code in answers is coloured by language, with a button to copy it.',
          },
        ],
      },
      html: {
        label: 'HTML',
        metaTitle: 'Chat with an HTML file offline on a Mac — Witlet',
        description:
          'Ask questions about a saved web page with an AI model that runs on your Mac. Witlet reads the text of the HTML file locally and uploads nothing.',
        title: 'Chat with an HTML file offline on your Mac',
        intro:
          'Witlet reads the text of a saved HTML file on your Mac and lets you ask questions about it. Scripts and styles are left out, and headings mark the sections answers point to.',
        cannot: 'Web addresses. Witlet does not open web pages itself, so save the page as a file first.',
        faq: [
          {
            q: 'Can I give it a web address?',
            a: 'No. Witlet does not open web pages. Save the page as an HTML file, or select the text in your browser and choose Services ▸ Ask Witlet.',
          },
          {
            q: 'Does it read the pictures on the page?',
            a: 'No. It reads the text of the HTML file.',
          },
        ],
      },
      rtf: {
        label: 'RTF',
        metaTitle: 'Chat with an RTF document offline on a Mac — Witlet',
        description:
          'Ask questions about RTF and RTFD documents with an AI model that runs on your Mac. Witlet reads them locally, and nothing is uploaded.',
        title: 'Chat with an RTF document offline on your Mac',
        intro:
          'Witlet reads rich text documents (.rtf and .rtfd) on your Mac and lets you ask questions about them. The file is not uploaded.',
        cannot: 'Nothing listed for RTF files. A file with no text to read is reported.',
        faq: [
          {
            q: 'Does it read .rtfd files too?',
            a: 'Yes. Witlet reads both .rtf and .rtfd documents.',
          },
          {
            q: 'Does it change my document?',
            a: 'No. Witlet only reads the file.',
          },
        ],
      },
    },
  },

  features: {
    items: {
      'quick-ask': {
        label: 'Quick Ask',
        metaTitle: 'Ask AI from any Mac app, offline: Quick Ask — Witlet',
        description:
          'Select text in any Mac app and ask Witlet about it from the Services menu or with a shortcut. A small panel answers on your Mac.',
        title: 'Ask from any Mac app with Quick Ask',
        intro:
          'Quick Ask is a small panel that opens over the app you are in. Select text, ask a question or choose a quick action, and the model on your Mac answers. Nothing in the panel is saved unless you say so.',
        rows: [
          ['Opens with', 'Control-Option-Command-Space, from anywhere, even over full-screen apps'],
          ['From selected text', 'Services ▸ Ask Witlet, or Services ▸ Summarise with Witlet'],
          ['From files in the Finder', 'Services ▸ Ask Witlet About Files'],
          ['Quick actions', 'Summarise, Explain, Key points, Draft a reply (Command-1 to Command-4)'],
          ['Saved', 'Nothing, unless you choose Continue in Witlet. The panel is cleared after 10 minutes hidden.'],
          ['Permissions', 'No extra permissions are needed'],
        ],
        steps: [
          'Select text in Mail, Safari or any other app.',
          'Control-click the selection and choose Services ▸ Ask Witlet, or press Control-Option-Command-Space.',
          'Type a question, or choose a quick action such as Summarise or Draft a reply.',
          'Copy the answer with Shift-Command-C, or choose Continue in Witlet to keep it as a saved chat.',
        ],
        faq: [
          {
            q: 'Can I change the keyboard shortcut?',
            a: 'Yes. Open Witlet ▸ Settings ▸ Quick Ask to change it or turn it off. If the keys are already taken, Witlet says so and keeps the old ones.',
          },
          {
            q: 'Does Witlet need to be open?',
            a: 'While the shortcut is on, Witlet keeps running after its last window closes. You can also have it open when you log in, in Settings ▸ Quick Ask.',
          },
          {
            q: 'Is the selected text sent anywhere?',
            a: 'No. macOS hands the selection to Witlet on your Mac, and the model that answers runs there.',
          },
        ],
      },
      dictation: {
        label: 'Dictation',
        metaTitle: 'Dictate to an offline AI chat on a Mac — Witlet',
        description:
          'Speak your message in Witlet for Mac. Speech is recognised on your Mac only, with no fallback to a server, and nothing is sent until you send the message.',
        title: 'Dictate your message on your Mac',
        intro:
          'In Witlet you can speak a message and see the words appear in the message box as you talk. You choose the language you speak and download it once. After that, speech is recognised on your Mac, and the audio is never sent anywhere.',
        rows: [
          ['Starts with', 'The microphone in the message box, or Shift-Command-D'],
          ['Recognised', 'On your Mac only'],
          ['Languages', '95 languages and variants, each downloaded once (about 35 MB)'],
          ['Where the words go', 'Into the message box, at the cursor, as you talk'],
          ['Kept', 'The text you send. No recording is kept.'],
          ['Cancel', 'Escape takes the dictated words out again'],
          ['Options', 'Double-click the microphone to choose another microphone, the language or Hold to record'],
          ['Permissions', 'macOS asks for the microphone the first time'],
        ],
        steps: [
          'Click the microphone in the message box, or press Shift-Command-D.',
          'The first time, choose the language you speak and download it, then allow the microphone when macOS asks.',
          'Speak. The words appear in the message box as you talk, and you can type at the same time.',
          'Click the microphone again or press Return to stop. Edit the words if you like, then send.',
        ],
        faq: [
          {
            q: 'Is my voice sent to a server?',
            a: 'No. Speech is recognised on your Mac, with no fallback to a server. Only the language download uses the internet, once.',
          },
          {
            q: 'Which languages can I dictate in?',
            a: '95 languages and variants. Change yours in Settings ▸ Voice, where you can also delete downloads. Speech is not available in Tagalog or Haitian Creole.',
          },
          {
            q: 'Is a recording kept?',
            a: 'No. The words go into the message box and the audio is not kept.',
          },
          {
            q: 'Dictation does not start. What should I check?',
            a: 'Check that you have chosen a spoken language in Settings ▸ Voice, and that Witlet is allowed to use the microphone in System Settings. If the microphone is off, the message box says so and can open System Settings.',
          },
        ],
      },
      'voice-mode': {
        label: 'Voice Mode',
        metaTitle: 'Talk to an offline AI on Mac, iPhone and iPad — Witlet',
        description:
          'Have a hands-free conversation with an AI model in Witlet. It listens, answers aloud and stops when you cut in. Your voice stays on your device.',
        title: 'Talk with your model, hands-free',
        intro:
          'In Voice Mode you talk with the model instead of typing. Witlet listens, sends what you said when you pause, and reads the answer aloud as it is written. Your voice is heard and spoken on your device only.',
        rows: [
          ['Starts with', 'The waveform button in the message box, or Control-Command-V on a Mac'],
          ['Works on', 'Mac, iPhone and iPad'],
          ['Languages', '95 languages and variants, each downloaded once (about 35 MB)'],
          ['Interrupt', 'Talk over the answer and it stops'],
          ['Kept', 'The words, in the chat. No recording is kept.'],
          ['Settings', 'Settings ▸ Voice: the language, the voice and the speaking rate'],
        ],
        steps: [
          'Open a chat and press the waveform button, or choose Chat ▸ Start Voice Chat on a Mac.',
          'The first time, choose the language you speak and download it, then allow the microphone.',
          'Talk. When you pause, Witlet sends what you said and reads the answer aloud.',
          'Talk over it to cut in. When you finish, the whole conversation is in the chat.',
        ],
        faq: [
          {
            q: 'Is my voice sent to a server?',
            a: 'No. Speech is turned into text on your device, and the answer is read by one of Apple’s voices on your device. No recording is kept.',
          },
          {
            q: 'Does Voice Mode work offline?',
            a: 'Yes, once a model and your language are downloaded.',
          },
          {
            q: 'What if I stop talking?',
            a: 'After about 30 seconds of silence Witlet pauses and turns the microphone off. Start it again when you are ready.',
          },
        ],
      },
      'iphone-ipad': {
        label: 'iPhone and iPad',
        metaTitle: 'Private, offline AI chat on iPhone and iPad — Witlet',
        description:
          'Run an AI model on your iPhone or iPad with Witlet. Chat offline, talk hands-free and ask about photos, scans and files. No account.',
        title: 'Witlet on iPhone and iPad',
        intro:
          'Witlet runs AI models on iPhone and iPad as it does on a Mac. Setup checks the device, recommends models that fit its memory and downloads the one you pick. After that, chat works offline.',
        rows: [
          ['Needs', 'iOS or iPadOS 17 or later. Setup says so if the device cannot run a model.'],
          ['Chats', 'On iPhone, swipe across the chat to open the list. On iPad it can stay beside the chat.'],
          ['Attach', 'Photos, pictures you take, scanned documents and files'],
          ['Speak', 'Tap the microphone to dictate, or hold it and let go when you are done'],
          ['Cannot read', 'Word files. Export them as PDF first.'],
          ['Only on the Mac', 'Library, Meetings, Quick Ask, Shortcuts and the local server'],
        ],
        steps: [
          'Get Witlet from the App Store on your iPhone or iPad and open it.',
          'Let setup check the device, then choose the kind of help you want.',
          'Choose a recommended model and download it. The download carries on if you leave the app.',
          'Chat, dictate or start a voice chat. It works in airplane mode too.',
        ],
        faq: [
          {
            q: 'Do my chats sync with my Mac?',
            a: 'No. Chats stay on the device where you wrote them. You can export or share a chat yourself.',
          },
          {
            q: 'Which models can my iPhone run?',
            a: 'It depends on the memory iOS lets Witlet use. Devices with 4 GB get the smallest models only. Every model shows how well it fits before you download it.',
          },
          {
            q: 'What happens if I leave the app during an answer?',
            a: 'iOS stops the model in the background. What was written is kept, and you can continue the answer when you come back.',
          },
        ],
      },
      pictures: {
        label: 'Pictures',
        metaTitle: 'Ask an offline AI about pictures on a Mac — Witlet',
        description:
          'With a model that can see, attach up to four pictures a message in Witlet for Mac. Pictures are shrunk and saved on your Mac, never uploaded.',
        title: 'Ask about pictures with a model that can see',
        intro:
          'Some of the models in Witlet can look at pictures as well as read text. Attach a photo, a screenshot or a diagram and ask about it. The picture stays on your Mac.',
        rows: [
          ['Needs', 'A model marked Text and images in the model list'],
          ['In one message', 'Up to 4 pictures'],
          ['How to add', 'The paperclip (Shift-Command-A), paste, or drop on the message box'],
          ['Prepared', 'Shrunk on your Mac and saved with the chat as small JPEGs'],
          ['Uploaded', 'Never'],
        ],
        steps: [
          'Open Window ▸ Models (Shift-Command-M) and download a model marked Text and images.',
          'In a chat that uses that model, click the paperclip, or paste or drop a picture on the message box.',
          'Ask your question about the picture.',
        ],
        faq: [
          {
            q: 'Which models can see pictures?',
            a: 'The ones marked Text and images in the model list. The model guides on this site say for each model whether it can.',
          },
          {
            q: 'What happens with a text-only model?',
            a: 'A text-only model cannot look at pictures. Witlet reads the words in the picture into text on your Mac instead, as it does with documents, so you can still ask about them.',
          },
          {
            q: 'Are my pictures uploaded?',
            a: 'No. They are shrunk on your Mac and saved with that chat.',
          },
        ],
      },
      tables: {
        label: 'Tables from pictures',
        metaTitle: 'Turn a picture of a table into Excel on a Mac — Witlet',
        description:
          'Witlet for Mac finds the table in a photo or screenshot and shows it as a grid to check, fix, copy, or save as CSV or Excel. Nothing is uploaded.',
        title: 'Turn a picture of a table into a spreadsheet',
        intro:
          'Give Witlet a photo or screenshot of a printed table and it shows the table as a grid beside the picture. Check it, fix what needs fixing, then copy it or save it as a file. The picture stays on your Mac.',
        rows: [
          ['Starts with', 'Extract Table on a picture in a chat, or File ▸ Extract Table from Picture'],
          ['Reads', 'Printed text, not handwriting or charts'],
          ['Cells it is unsure of', 'Tinted, so you can check those first'],
          ['You can change', 'Any cell, the rows and columns, and whether the first row is a header'],
          ['Copy', 'As a table for Numbers, Excel or Pages, or as Markdown'],
          ['Save as', 'CSV or Excel'],
          ['Uploaded', 'Never. The table is found on your Mac.'],
        ],
        steps: [
          'Control-click a picture in the message box or a chat and choose Extract Table. For a picture in a file, choose File ▸ Extract Table from Picture.',
          'Check the grid against the picture, starting with the tinted cells. Double-click a cell to fix it.',
          'Add or remove rows and columns if you need to, and say whether the first row is a header.',
          'Copy the table with Command-C, save it as CSV or Excel, or choose Ask About This Table to ask about it in a chat.',
        ],
        faq: [
          {
            q: 'How accurate is it?',
            a: 'It can get things wrong. It may misread a character, such as O for 0, join two columns or split one. Check the grid against the picture before you rely on it.',
          },
          {
            q: 'Do I need a model that can see pictures?',
            a: 'No. The table is found with text recognition on your Mac, not by the model.',
          },
          {
            q: 'How long does it take?',
            a: 'Usually a few seconds. While Witlet is writing an answer it can take much longer, and the window says so.',
          },
          {
            q: 'What if Witlet finds no table?',
            a: 'It says so and offers the text in the picture instead.',
          },
        ],
      },
      library: {
        label: 'Library',
        metaTitle: 'Search your files and ask them, offline on a Mac — Witlet',
        description:
          'Add folders to the Library in Witlet for Mac, search the text in their files and ask about them. Answers name the file and the place. Nothing is uploaded.',
        title: 'Search your folders and ask them questions',
        intro:
          'Add folders to the Library and Witlet reads the text in their files on your Mac. You can then search all of them as you type, or ask a question in a chat and get an answer that shows which files it came from.',
        rows: [
          ['Set up in', 'Settings ▸ Library ▸ Add Folder'],
          ['Reads', 'PDF, Word, RTF, text, Markdown, code, HTML, Excel and CSV files, and the text in pictures'],
          ['Search with', 'File ▸ Search Library (Shift-Command-F)'],
          ['Ask with', 'The books button in the message box: My Library, or one folder'],
          ['Answers show', 'Numbered sources, each with the file and the place in it'],
          ['Left out', 'Among others, files over 25 MB, password-protected files, and iCloud files that are not on your Mac. Show Skipped Files says why for each.'],
          ['Your files', 'Never changed and never uploaded'],
        ],
        steps: [
          'Open Witlet ▸ Settings ▸ Library, click Add Folder and choose a folder. Witlet reads its files in the background.',
          'To find something, choose File ▸ Search Library (Shift-Command-F) and type. Select a result to see the text around the match.',
          'To ask a question, click the books button in the message box, choose My Library or one folder, and send your question.',
          'Click a source under the answer to read the passage it came from. You can open the file from there.',
        ],
        faq: [
          {
            q: 'What happens when my files change?',
            a: 'While Witlet is open, a file you add, edit, rename or delete is updated in the Library a couple of seconds later. Changes made while Witlet was closed are caught up the next time it opens.',
          },
          {
            q: 'What if the answer is not in my files?',
            a: 'When nothing in the Library matches, Witlet says so instead of letting the model answer from memory. You can then choose Ask Without Library.',
          },
          {
            q: 'Can it find the same idea in other words?',
            a: 'Yes, with one more download of 252 MB, offered in Settings ▸ Library ▸ Search by Meaning. Witlet then also finds passages that say the same thing in other words or in another language. Your files are still read only on your Mac.',
          },
          {
            q: 'Can the Library read Notes or Mail?',
            a: 'Not directly. Export a note as a PDF, or save an email as rich text or plain text, into a folder that is in your Library.',
          },
        ],
      },
      meetings: {
        label: 'Meetings',
        metaTitle: 'Record and transcribe meetings offline on a Mac — Witlet',
        description:
          'Record a meeting in Witlet for Mac and see the words as they are heard. The transcript and notes are made on your Mac, and the recording stays there.',
        title: 'Record a meeting and get notes on your Mac',
        intro:
          'Witlet records a meeting or a voice note from the microphone and shows the words as they are heard. When you stop, the model on your Mac writes the notes. The recording, the transcript and the notes stay on your Mac.',
        rows: [
          ['Starts with', 'File ▸ New Recording, or Control-Command-R'],
          ['Records', 'The microphone. The sound other apps play is not recorded.'],
          ['Transcript', 'Recognised on your Mac only'],
          ['Notes', 'Summary, key points, decisions, action items to tick and open questions, each with the time it was said'],
          ['Export', 'Markdown, PDF or plain text, or Copy Notes'],
          ['Space needed', 'About 30 MB an hour'],
          ['Delete', 'Only the recording, or the whole meeting'],
          ['Language', 'Chosen before you start, with the button beside New Recording. Each is downloaded once.'],
          ['Permissions', 'macOS asks for the microphone the first time'],
        ],
        steps: [
          'Choose the meeting’s language with the button beside New Recording. Then choose File ▸ New Recording, or press Control-Command-R, and allow the microphone when macOS asks the first time.',
          'Talk. The words show as they are heard, and you can pause at any time.',
          'Press Control-Command-R again to stop. The model your chat uses then writes the notes.',
          'Click a time in the notes or the transcript to play the recording from there. The notes can be wrong, so check them and edit what needs it.',
          'Export the meeting, or choose Ask About This Meeting to ask about it in a chat.',
        ],
        faq: [
          {
            q: 'Can it record both sides of a call?',
            a: 'It records only what the microphone hears. Play the call through your Mac’s speakers and it hears both sides. With headphones on, only you are heard.',
          },
          {
            q: 'Do I need permission to record people?',
            a: 'Recording other people may need their consent where you are. Witlet reminds you of this the first time you record.',
          },
          {
            q: 'Is the recording sent anywhere?',
            a: 'No. Speech is recognised and the notes are written on your Mac. Only the language you choose is downloaded, once.',
          },
          {
            q: 'What if Witlet quits while recording?',
            a: 'Only the last moments are lost. The next time you open Meetings the recording is listed as recovered, and Transcribe Recording makes its transcript again.',
          },
        ],
      },
      shortcuts: {
        label: 'Shortcuts, Spotlight and Siri',
        metaTitle: 'Offline AI in Mac Shortcuts, Spotlight and Siri — Witlet',
        description:
          'Use Witlet in the Shortcuts app on your Mac: ask a question, summarise text or ask about files, and pass the answer on. In Spotlight and Siri too.',
        title: 'Use Witlet in Shortcuts, Spotlight and Siri',
        intro:
          'Witlet adds its own actions to the Shortcuts app, so a shortcut can ask the model on your Mac and use the answer in its next step. Several of them also work from Spotlight and Siri, with no shortcut to make.',
        rows: [
          ['Ask Witlet', 'Asks a question, with an assistant and some text if you like'],
          ['Run Quick Action', 'Summarise, Explain, Key points or Draft a reply, on some text'],
          ['Ask Witlet About Files', 'Up to 3 documents and a question, or a summary if you leave the question empty'],
          ['Also in Shortcuts', 'Open Quick Ask, New Chat and Start Recording'],
          ['In Spotlight and Siri', 'Ask Witlet, Run Quick Action, Open Quick Ask and Start Recording'],
          ['Length of an answer', 'Up to about 2,000 characters'],
          ['Answers are written', 'On your Mac only'],
        ],
        steps: [
          'Open the Shortcuts app and make a new shortcut.',
          'Find Witlet among the actions and add one, such as Ask Witlet.',
          'Write the question, or use text from an earlier action. Choose an assistant if you want one.',
          'Add an action that uses the answer, such as Copy to Clipboard, and run the shortcut.',
          'To ask without a shortcut, type “Ask Witlet” in Spotlight or say it to Siri.',
        ],
        faq: [
          {
            q: 'Does Witlet need to be open?',
            a: 'No. Ask Witlet, Run Quick Action and Ask Witlet About Files run without opening Witlet’s window, even when Witlet is not running. Setup has to be finished, with a model downloaded.',
          },
          {
            q: 'What if Witlet is already writing an answer?',
            a: 'The shortcut waits for up to a minute. It never stops an answer in a chat or in Quick Ask.',
          },
          {
            q: 'What happens if something goes wrong?',
            a: 'The shortcut says what happened in plain words, for example when the model is missing, memory is short or a file cannot be read.',
          },
        ],
      },
      export: {
        label: 'Share and export',
        metaTitle: 'Export an AI chat as Markdown, PDF or text — Witlet',
        description:
          'Save or share a Witlet chat as plain text, Markdown or a paginated PDF, or export every chat into one file. Exports are made on your Mac.',
        title: 'Export a chat as Markdown, PDF or plain text',
        intro:
          'Witlet shares or exports a chat only when you ask. Choose plain text, Markdown or PDF for one chat, or save every chat in one file.',
        rows: [
          ['Formats', 'Plain text, Markdown and PDF'],
          ['Shortcut', 'Shift-Command-E exports the chat as Markdown'],
          ['An export includes', 'The title, model, dates and number of messages'],
          ['Markdown', 'YAML front matter, and pictures in the file if you choose'],
          ['PDF', 'Paginated (Letter or A4 by region), with formatted answers, coloured code, pictures and page numbers'],
          ['Everything at once', 'File ▸ Export All Chats saves every chat in one .witletexport file'],
        ],
        steps: [
          'Open the chat you want to keep.',
          'Click the Share button in the toolbar, or choose Chat ▸ Export Chat.',
          'Choose plain text, Markdown or PDF, then where to save it or who to share it with.',
          'For a copy of everything, choose File ▸ Export All Chats.',
        ],
        faq: [
          {
            q: 'Where does an exported chat go?',
            a: 'Export saves a file where you choose. Share hands the chat to the app or person you pick in the macOS share menu. Witlet does not receive either.',
          },
          {
            q: 'Can I export while an answer is being written?',
            a: 'Wait until the answer is finished. Then the chat can be exported.',
          },
          {
            q: 'Can I back up all my chats?',
            a: 'Yes. File ▸ Export All Chats saves every chat, with its pictures and the text of its documents, in one file.',
          },
        ],
      },
      assistants: {
        label: 'Your own assistants',
        metaTitle: 'Make your own offline AI assistant on a Mac — Witlet',
        description:
          'Make as many assistants as you like in Witlet for Mac, each with a name, an icon and your own instructions. They run on your Mac with any downloaded model.',
        title: 'Make your own assistant in Witlet',
        intro:
          'Besides its six built-in assistants, Witlet lets you make your own. Give one a name, an icon and instructions, and choose it for a chat. Witlet always adds its safety guidance to your instructions.',
        rows: [
          ['How many', 'As many as you like'],
          ['Each has', 'A name, an icon and your own instructions'],
          ['Where', 'Settings ▸ Assistants, or New Assistant in the chat'],
          ['Choose one', 'The assistant button in the toolbar of a new chat, or Option-Command-A'],
          ['Starting point', 'Any assistant, built-in ones included, can be duplicated'],
          ['Always added', 'Witlet’s safety guidance'],
          ['Share one', 'As a small .witletassistant file, from the ⋯ button in Settings ▸ Assistants'],
        ],
        steps: [
          'Open Witlet ▸ Settings ▸ Assistants and choose New Assistant.',
          'Give it a name and an icon, and write what you want it to do.',
          'Start a new chat, click the assistant button in the toolbar and choose it.',
          'The first message fixes the assistant for that chat. It also becomes the default for new chats and Quick Ask.',
        ],
        faq: [
          {
            q: 'What happens to chats if I edit or delete an assistant?',
            a: 'Editing an assistant changes its next answers in every chat that uses it. Deleting one keeps its chats, which then answer as the default assistant.',
          },
          {
            q: 'Can I start from a built-in assistant?',
            a: 'Yes. Duplicate any of the six built-in assistants and change the copy.',
          },
          {
            q: 'Do my instructions leave my Mac?',
            a: 'No. Assistants are stored with your chats on your Mac. One leaves it only if you share or export it.',
          },
          {
            q: 'Can I share an assistant with someone?',
            a: 'Yes. In Settings ▸ Assistants, click the ⋯ button beside it and choose Share or Export. The file holds only its name, icon and instructions. Whoever opens it in Witlet sees all of that first, and it is added only when they click Add Assistant.',
          },
        ],
      },
      projects: {
        label: 'Projects',
        metaTitle: 'Organise AI chats into projects on a Mac — Witlet',
        description:
          'Keep related Witlet chats together in projects: named folders in the sidebar with their own icon and, if you like, their own assistant for new chats.',
        title: 'Organise chats into projects',
        intro:
          'A project is a named folder in the Witlet sidebar for chats that belong together. It sits between your pinned chats and the dated ones, and it can have its own assistant for new chats.',
        rows: [
          ['A project has', 'A name, an icon and, optionally, the assistant its new chats start with'],
          ['Make one', 'New Project (Control-Command-N), or the folder button in the sidebar'],
          ['Move a chat', 'Move to Project in the chat’s menu (Option-Command-P), or drag it onto a project'],
          ['Undo', 'Every move can be undone'],
          ['Delete', 'Keep the project’s chats, or delete them with it'],
        ],
        steps: [
          'Press Control-Command-N, or click the folder button in the sidebar.',
          'Give the project a name and an icon. Choose an assistant for its new chats if you want one.',
          'Drag chats onto the project, or use Move to Project in a chat’s menu.',
          'Start a chat inside the project from the plus button on its header.',
        ],
        faq: [
          {
            q: 'What happens to the chats when I delete a project?',
            a: 'You choose. Delete the project and keep its chats, which can be undone, or delete the chats with it.',
          },
          {
            q: 'Does search still find chats in a project?',
            a: 'Yes. Search opens projects that have matches, and a project’s name finds all its chats.',
          },
          {
            q: 'Do pinned or archived chats lose their project?',
            a: 'No. Pinned and archived chats keep their project.',
          },
        ],
      },
      offline: {
        label: 'Offline and private',
        metaTitle: 'Offline AI chat for Mac that works in airplane mode — Witlet',
        description:
          'After one model download, Witlet chats on your Mac with no internet connection. Chats, documents, pictures and dictation stay on your Mac. No account.',
        title: 'AI chat that works offline on your Mac',
        intro:
          'Witlet downloads an AI model once, then runs it on your Mac. Turn on airplane mode and the chat keeps answering. Your chats, documents, pictures and dictation stay on your Mac, and there is no account.',
        rows: [
          ['Chat', 'Runs on your Mac, including in airplane mode'],
          ['Account', 'None'],
          ['Stays on your Mac', 'Chats, documents, pictures, text sent from other apps and dictation'],
          ['Uses the network for', 'Downloading the model you chose, a small signed list of models at most once a day, and Help & Support when you use it'],
          ['Models come from', 'Hugging Face, pinned to a fixed version and checked after download'],
          ['Delete everything', 'Settings ▸ General ▸ Delete All Data, which offers to export your chats first'],
        ],
        steps: [
          'Get Witlet from the Mac App Store and finish setup, which downloads one model.',
          'Turn off Wi-Fi, or turn on airplane mode.',
          'Keep chatting. The chat says Offline, nothing leaves your Mac.',
        ],
        faq: [
          {
            q: 'When does Witlet use the internet?',
            a: 'To download a model you chose, and at most once a day, if you are online, to fetch a small signed list of models. That request sends nothing about you or your Mac. Links to the privacy policy, terms and support page open in your browser. Help & Support, once you open it, goes online to send your report and fetch replies.',
          },
          {
            q: 'How is this different from an online chatbot?',
            a: 'An online chatbot runs on someone else’s computers, so what you type leaves your Mac. Witlet runs the model on your Mac, and after the download it works with no connection.',
          },
          {
            q: 'Where are my chats kept?',
            a: 'On your Mac, inside the app. They are not uploaded and not synced by Witlet. Deleting a chat removes it from the app.',
          },
        ],
      },
    },
  },
};
