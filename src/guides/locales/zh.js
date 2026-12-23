// Simplified Chinese (简体中文) words for the guide pages. The keys match en.js.
export default {
  code: 'zh',
  name: '简体中文',
  tag: 'zh-Hans',
  store: '',

  units: {
    gb: '{n} GB',
    mb: '{n} MB',
    billion: '{n}B',
    tokens: '{n} 个 token',
    bits: '{n} 位',
  },

  fit: {
    excellent: '非常合适',
    good: '合适',
    poor: '不太合适',
    wontRun: '无法运行',
  },

  style: { A: '快速轻巧', B: '均衡', C: '最细致' },

  chrome: {
    skipLink: '跳到正文',
    homeLabel: 'Witlet 首页',
    home: '首页',
    guides: '指南',
    privacy: '隐私',
    support: '支持',
    privacyPolicy: '隐私政策',
    terms: '使用条款',
    englishOnly: '英文',
    cta: '获取 App',
    menuOpen: '打开菜单',
    menuClose: '关闭菜单',
    mainNav: '主导航',
    breadcrumbs: '当前位置',
    languages: '本页的其他语言版本',
    tagline: '私密 AI，就在你现有的 Mac 上。',
    trademark: 'Mac 和 macOS 是 Apple Inc. 的商标。',
    factsTitle: '基本信息',
    howTitle: '在 Witlet 中怎么做',
    faqTitle: '常见问题',
    relatedTitle: '相关指南',
    allGuides: '所有指南',
    checked: '以上信息已于 {date}对照 Witlet 模型目录核实。',
    getTitle: '在你的 Mac 上获取 Witlet',
    getText:
      '可在 Mac App Store 免费下载。需要配备 Apple 芯片（M1 或更新）的 Mac，以及 macOS 14 Sonoma 或更高版本。无需创建账户。',
    storeCta: '在 Mac App Store 中查看',
    wrongNote: '回答来自在你的 Mac 上运行的模型，可能有误。重要内容请自行核实。',
  },

  notFound: {
    metaTitle: '找不到页面 — Witlet',
    description: '这个页面不存在。请前往 Witlet 首页或指南列表。',
    title: '这里没有这个页面',
    text: '地址可能输错了，或者页面已经移走。',
    home: '前往首页',
    guides: '查看所有指南',
  },

  home: {
    metaTitle: 'Witlet — 在 Mac 上离线运行的私密 AI 聊天',
    description:
      'Witlet 会检查你的 Mac，显示哪些 AI 模型合适，并帮你设置好一个。你可以离线聊天、就 PDF 和其他文档提问、听写，还能在任何 App 中提问。',
    eyebrow: '适用于配备 Apple 芯片的 Mac',
    title: '在你现有的 Mac 上运行的私密 AI',
    subtitle:
      'Witlet 会检查你的 Mac，显示哪些 AI 模型适合你想做的事，并帮你设置好一个。下载一次后，聊天可离线进行，你输入的内容会留在你的 Mac 上。',
    pointsTitle: 'Witlet 的作用',
    points: [
      {
        title: '选出合适的模型',
        text: '在你下载之前，每个模型都会用通俗的话针对你的 Mac 评级，从“非常合适”到“无法运行”。',
      },
      {
        title: '可离线使用',
        text: '模型在你的 Mac 上运行。打开飞行模式，照样可以聊天。',
      },
      {
        title: '阅读你的文档',
        text: '可以附加 PDF、Word 文件、电子表格等。它们在你的 Mac 上读取，回答会指出内容出自哪一页。',
      },
      {
        title: '在你的文件中找答案',
        text: '把文件夹添加到资料库，就能一次向所有文件提问。回答会显示内容出自哪个文件的哪个位置。',
      },
      {
        title: '记录会议笔记',
        text: '在你的 Mac 上录制会议。停止后，Witlet 会写出摘要、决定和待办事项。',
      },
      {
        title: '在任何 App 中回答',
        text: '选中文本，从“服务”菜单中选取“询问 Witlet”，或按 Control-Option-Command-空格键。',
      },
      {
        title: '能听也能看',
        text: '在你的 Mac 上听写消息。使用能看图片的模型时，最多可附加四张图片。',
      },
      {
        title: '聊天归你所有',
        text: '无需账户。聊天留在你的 Mac 上，并且可以导出为纯文本、Markdown 或 PDF。',
      },
    ],
    needsTitle: '你需要什么',
    needs: [
      '配备 Apple 芯片（M1 或更新）的 Mac。',
      'macOS 14 Sonoma 或更高版本。',
      '8 GB 内存可运行小型模型。16 GB 或以上会更宽裕。',
    ],
    guidesTitle: '指南',
    guidesText: '按模型、Mac 内存大小、任务、文档类型和功能，分别列出基本信息和操作步骤。',
    guidesCta: '查看所有指南',
    fullSite: '完整的 Witlet 网站是英文的，其中包含隐私政策、使用条款和支持解答。',
    fullSiteCta: '打开英文网站',
  },

  directory: {
    metaTitle: 'Witlet 指南：模型、Mac、文档和功能',
    description:
      '所有 Witlet 指南的完整列表：可在 Mac 上运行的 AI 模型、各种内存大小适合哪些模型，以及任务、文档类型和功能，都附有基本信息和操作步骤。',
    title: 'Witlet 指南',
    intro:
      '每篇指南都先列出基本信息，再说明在 Witlet 中怎么做，最后回答常见问题。模型信息来自 App 自己使用的模型目录。',
    sections: {
      models: { title: 'AI 模型', text: '每个模型需要什么，适合哪些 Mac。' },
      memory: { title: '按 Mac 内存', text: '8、16、24、32 或 64 GB 内存的 Mac 能运行什么。' },
      use: { title: '任务', text: 'Witlet 内置的六个助手。' },
      documents: { title: '文档', text: 'Witlet 能在你的 Mac 上读取的文件类型。' },
      features: { title: '功能', text: 'App 还能做什么，以及怎么做。' },
    },
  },

  model: {
    metaTitle: 'Mac 离线运行 {name} — Witlet',
    description:
      '在 Mac 版 Witlet 中使用 {name}：下载大小 {size}，运行时约需 {memory} 内存。了解它适合哪些 Mac，以及如何设置。',
    title: '在你的 Mac 上离线运行 {name}',
    intro:
      '{name} 是 Witlet 可以下载并在配备 Apple 芯片的 Mac 上运行的 AI 模型之一。下载完成后，它无需联网即可回答，你输入的内容会留在你的 Mac 上。',
    introVision: '它能看图片，也能读文本。',
    listLabel: '{name}：下载大小 {size}',
    rows: {
      model: '模型',
      type: '类型',
      size: '下载大小',
      memory: '运行时占用内存',
      parameters: '参数',
      bits: '每个权重的位数',
      context: '最长对话',
      licence: '许可证',
      source: '文件来源',
      picks: 'Witlet 星标推荐给',
    },
    typeText: '仅文本',
    typeVision: '文本和图片',
    memoryValue: '约 {memory}，按较长的日常对话估算',
    parametersActive: '共 {total}，每次使用其中 {active}',
    licenceAccept: '下载前，Witlet 会请你接受该许可证及其可接受使用政策。',
    sourceValue: 'Hugging Face，锁定在固定版本，下载后会经过检查',
    picksValue: '内存为 {sizes} 的 Mac',
    picksNone: '不在星标推荐之列。它在完整的模型列表中。',
    fitTitle: '哪些 Mac 可以运行 {name}？',
    fitIntro:
      '这些评级是用 Witlet 自己的内存公式，按每种内存大小的一般 Mac 算出的。App 会实际测量你的 Mac；如果可用内存很少，或者芯片的写作速度比你的阅读速度慢，评级可能会降低。',
    fitColumns: { memory: 'Mac 的内存', fit: '按内存评级' },
    fitRow: '{n} GB 内存的 Mac',
    howTitle: '如何在 Witlet 中运行 {name}',
    steps: [
      '从 Mac App Store 获取 Witlet 并打开。设置过程会检查你的 Mac 的芯片、内存和存储空间。',
      '选择你想要的帮助类型。在模型列表中打开“技术细节”，以显示模型的真实名称。',
      '选择 {name} 并开始下载（{size}）。文件送达后，Witlet 会进行检查。',
      '下载完成后，聊天就会打开。从这时起可离线使用。',
      '已经在用 Witlet？打开“窗口” ▸ “模型”（Shift-Command-M），找到 {name} 并下载。它会在后台下载，你可以继续聊天。',
    ],
    faq: {
      memoryQ: '{name} 需要多少内存？',
      memoryA:
        'Witlet 估计，进行较长的日常对话时它约需 {memory} 内存。在一般的 Mac 上，内存达到 {n} GB 时，它才开始达到“合适”或更高的评级。',
      sizeQ: '{name} 的下载文件有多大？',
      sizeA:
        '{size}。Witlet 会在开始前显示大小，在文件送达后进行检查；如果下载中断，会从停下的地方继续。',
      picturesQ: '{name} 能看图片吗？',
      picturesYes: '能。每条消息最多可附加、粘贴或拖入四张图片。图片会在你的 Mac 上缩小，并与聊天一起存储。',
      picturesNo:
        '不能。它只能读写文本。不过它仍然可以回答有关文档的问题，因为 Witlet 会在你的 Mac 上把 PDF、Word 文件和电子表格转成文本。要处理图片，请选择标有“文本和图片”的模型。',
      offlineQ: '{name} 不联网也能用吗？',
      offlineA: '能，下载完成后即可。模型在你的 Mac 上运行，所以在飞行模式下聊天也照常可用。',
    },
  },

  memory: {
    metaTitle: '{n} GB 内存的 Mac 能离线运行哪些 AI 模型 — Witlet',
    description:
      '{n} GB 内存的 Mac 可以离线运行什么：Witlet 为它星标推荐的三个模型及其下载大小，以及模型目录中每个模型的合适程度。',
    title: '适合 {n} GB 内存 Mac 的 AI 模型',
    intro:
      '在 {n} GB 内存的 Mac 上，Witlet 会预留约 {reserved} 给 macOS 和日常 App。剩下的内存决定了哪些 AI 模型运行得好。下面先列出 Witlet 为这个内存大小星标推荐的三个模型，然后是它提供的所有模型。',
    listLabel: '{n} GB 内存的 Mac',
    rows: {
      memory: 'Mac 的内存',
      reserved: '留给 macOS 和 App',
      limit: '模型最多可使用',
      picks: '星标模型',
    },
    about: '约 {value}',
    picksTitle: '三个星标模型',
    picksColumns: { option: '推荐', model: '模型', size: '下载大小', memory: '运行时占用内存', fit: '按内存评级' },
    allTitle: '{n} GB 内存的 Mac 上的所有模型',
    allIntro:
      '评级是用 Witlet 自己的内存公式，按这个内存大小的一般 Mac 算出的。App 会实际测量你的 Mac；如果可用内存很少，或者芯片的写作速度比你的阅读速度慢，评级可能会降低。',
    allColumns: { model: '模型', type: '类型', size: '下载大小', fit: '按内存评级' },
    steps: [
      '不确定你的 Mac 有多少内存？打开苹果菜单，选取“关于本机”。',
      '打开 Witlet。设置过程会读取芯片、内存和存储空间，然后用一句话告诉你这台 Mac 可以运行什么。',
      '选择你想要的帮助类型，再选一个星标模型并下载。',
      '离线聊天。以后要添加或移除模型，请打开“窗口” ▸ “模型”（Shift-Command-M）。',
    ],
    faq: {
      pickQ: '{n} GB 内存的 Mac 应该选哪个 AI 模型？',
      pickA:
        'Witlet 为它星标推荐了三个模型。“快速轻巧”的是 {a}，“均衡”的是 {b}，“最细致”的是 {c}。在 App 中，它们用通俗的话来描述；打开“技术细节”后会显示它们的名称。',
      otherQ: '我的 Mac 内存大小不在其中。该看哪篇指南？',
      otherA:
        'Witlet 会在 8、16、24、32 和 64 GB 中，取你的 Mac 能达到的最大一档来规划。18 GB 的 Mac 按 16 GB 规划，96 GB 的 Mac 按 64 GB 规划。',
      freezeQ: '模型会让 {n} GB 内存的 Mac 卡死吗？',
      freezeA:
        '如果模型需要的内存超过 macOS 允许它使用的量，或者超过当前可用的量，Witlet 就不会载入它，而是给你一条清楚的提示。对于内存刚好够用的模型，关闭其他 App 可以腾出足够的内存。',
      macsQ: 'Witlet 支持哪些 Mac？',
      macsA:
        '配备 Apple 芯片（M1 或更新）并运行 macOS 14 Sonoma 或更高版本的 Mac。不支持 Intel Mac。8 GB 内存足以运行小型模型，16 GB 或以上会更宽裕。',
    },
  },

  use: {
    rows: {
      assistant: 'Witlet 中的助手',
      purpose: '用途',
      behaviour: '回答方式',
      models: '适用模型',
      limits: '须知',
    },
    modelsValue: 'Witlet 中的所有模型。使用任何一个模型都可以附加文档。',
    steps: [
      '设置时，在“你的任务”这一步选择“{label}”。',
      '之后，开始一个新聊天，点按工具栏中的助手按钮（Option-Command-A），然后选取“{label}”。',
      '输入消息，或按 Shift-Command-D 听写。如果问题与某个文档有关，按 Shift-Command-A 附加该文档。',
      '在其他 App 中，选中文本，按住 Control 键点按它，然后选取“服务” ▸ “询问 Witlet”。',
    ],
    items: {
      write: {
        label: '写作与改写',
        metaTitle: 'Mac 离线 AI 写作助手 — Witlet',
        description:
          '用在你的 Mac 上运行的 AI 模型撰写和改写邮件、信件和帖子。Witlet 可离线使用，你输入的内容会留在你的 Mac 上。',
        title: '你的 Mac 上的离线写作助手',
        intro:
          '“写作与改写”是 Witlet 内置的六个助手之一。它帮你写邮件、信件和帖子，并且在你的 Mac 上运行，所以草稿也留在那里。',
        purpose: '用你自己的口吻写邮件、信件和帖子',
        behaviour: '它得到的指示是：亲切、清晰，并保留你的原意和口吻。',
        limits: '与 16 GB 或以上内存的 Mac 上的较大模型相比，8 GB 内存的 Mac 上的小型模型写出的文字更短、更简单。',
        faq: [
          {
            q: '我写的内容会被发送到别处吗？',
            a: '不会。模型在你的 Mac 上运行，聊天也存储在那里。模型下载完成后，写作不需要联网。',
          },
          {
            q: '它会保留我自己的口吻吗？',
            a: '助手得到的指示是保留你的原意和口吻。发送前请先读一遍结果。回答可能有误，也可能不像你的口吻。',
          },
          {
            q: '可以在“邮件”或其他 App 中使用吗？',
            a: '可以。在任何 App 中选中文本，按住 Control 键点按它，然后选取“服务” ▸ “询问 Witlet”，或按 Control-Option-Command-空格键。面板中有“起草回复”操作。',
          },
        ],
      },
      summarise: {
        label: '总结文档',
        metaTitle: 'Mac 离线 AI 总结文档 — Witlet',
        description:
          '让你的 Mac 上的 AI 模型提取长篇报告和文章的要点。Witlet 可读取 PDF、Word 文件和电子表格，无需上传。',
        title: '在你的 Mac 上离线总结文档',
        intro:
          '“总结文档”是 Witlet 内置的六个助手之一。附加一份报告或一篇文章，让它列出要点。文件在你的 Mac 上读取，不会上传。',
        purpose: '长篇报告和文章的要点',
        behaviour: '它得到的指示是：用通俗的语言准确、简要地总结。',
        limits:
          '长文档会被切分成多个部分，只有与每个问题最相关的部分会交给模型。在 8 GB 内存的 Mac 上，较短的文档效果最好。',
        faq: [
          {
            q: '它能总结多长的文档？',
            a: '一条消息最多可包含三个文档，每个最大 25 MB。长文档会被切分成多个部分，只会使用与你的问题最相关的部分，所以对于长文件，请一次只问一个主题。',
          },
          {
            q: '可以附加哪些文件？',
            a: 'PDF（包括扫描版）、Word、RTF、HTML、Markdown、纯文本和代码，以及 Excel、CSV 和 TSV 电子表格。无法读取 Numbers 文件和较旧的 .xls 格式。',
          },
          {
            q: '文档会被上传吗？',
            a: '不会。Witlet 在你的 Mac 上把它转成文本。聊天保留的是这些文本，而不是文件本身。',
          },
        ],
      },
      study: {
        label: '学习与讲解',
        metaTitle: 'Mac 离线 AI 学习助手 — Witlet',
        description:
          '让在你的 Mac 上运行的 AI 模型清晰、循序渐进地讲解新主题。Witlet 可离线使用，所以没有信号时也能帮上忙。',
        title: '你的 Mac 上的离线学习助手',
        intro:
          '“学习与讲解”是 Witlet 内置的六个助手之一。你可以让它一步一步讲解某个主题。它在你的 Mac 上运行，所以没有信号时也能用。',
        purpose: '清晰、循序渐进地讲解新主题',
        behaviour: '它得到的指示是：做一位耐心的辅导老师，一步一步讲解，并确认你是否听懂了。',
        limits: 'Witlet 不是考试的官方资料来源。重要内容请对照你的课程资料核实。',
        faq: [
          {
            q: '不联网也能学习吗？',
            a: '能。模型下载完成后，聊天在你的 Mac 上运行，在飞行模式下也可以。',
          },
          {
            q: '可以就我自己的笔记或教材的某一章提问吗？',
            a: '可以。每条消息最多可附加三个文档，比如 PDF 或 Word 文件。回答会指出内容出自哪一页或哪一节。',
          },
          {
            q: '这些讲解可信吗？',
            a: '不能全信。回答来自在你的 Mac 上运行的模型，可能有误或不完整。凡是考试会考到的内容，请自行核实。',
          },
        ],
      },
      translate: {
        label: '翻译',
        metaTitle: 'Mac 离线 AI 翻译文本 — Witlet',
        description:
          '用在你的 Mac 上运行的 AI 模型翻译文本。Witlet 可离线使用，不会向任何翻译服务发送任何内容。',
        title: '在你的 Mac 上离线翻译文本',
        intro:
          '“翻译”是 Witlet 内置的六个助手之一。粘贴或听写一段文本，让它译成另一种语言。模型在你的 Mac 上运行，所以文本不会发送给翻译服务。',
        purpose: '自然流畅的多语言翻译',
        behaviour: '它得到的指示是：译文忠实、自然，人名和数字保持不变。',
        limits: '哪些语言效果好，取决于你选择的模型。Witlet 没有列出每个模型支持的语言，所以请先用一小段文本试试。',
        faq: [
          {
            q: '它能翻译哪些语言？',
            a: '这取决于模型。Witlet 没有公布每个模型支持的语言列表。请先用一小段你能核对的文本试试；如果效果不好，就换一个更大的模型。',
          },
          {
            q: '我的文本会发送给翻译服务吗？',
            a: '不会。模型在你的 Mac 上运行。下载完成后，翻译不需要联网。',
          },
          {
            q: '它能翻译整份文档吗？',
            a: '你可以附加一份文档，让它把其中的某些部分译成另一种语言。长文档会被切分成多个部分，每个问题只会用到其中一些，所以 Witlet 不是逐页翻译整个文件的工具。',
          },
        ],
      },
      brainstorm: {
        label: '头脑风暴和规划',
        metaTitle: 'Mac 离线 AI 头脑风暴和规划 — Witlet',
        description:
          '让在你的 Mac 上运行的 AI 模型给出想法、名字、大纲和计划。Witlet 可离线使用，尚未成形的想法会留在你的 Mac 上。',
        title: '在你的 Mac 上离线头脑风暴和规划',
        intro:
          '“头脑风暴和规划”是 Witlet 内置的六个助手之一。你可以向它要想法、名字、大纲或计划。它在你的 Mac 上运行，所以早期的想法不会外传。',
        purpose: '想法、名字、大纲和计划',
        behaviour: '它得到的指示是：做一位有创意的伙伴，给出多样而实用的想法。',
        limits: '模型不了解训练之后发生的事，也无法上网查询。事实、日期和价格请自行核实。',
        faq: [
          {
            q: '它能上网搜索创意吗？',
            a: '不能。Witlet 不会浏览网页。想法来自你的 Mac 上的模型，所以事实、日期和价格请自行核实。',
          },
          {
            q: '可以把相关的聊天放在一起吗？',
            a: '可以。把它们放进项目，也就是边栏中一个有名称的文件夹。项目可以为新聊天设定自己的助手。',
          },
          {
            q: '可以把它写的计划存下来吗？',
            a: '可以。将聊天导出为纯文本、Markdown 或 PDF，或按 Shift-Command-C 拷贝最后一个回答。',
          },
        ],
      },
      code: {
        label: '代码帮助',
        metaTitle: 'Mac 离线 AI 编程助手 — Witlet',
        description:
          '用在你的 Mac 上运行的 AI 模型解释、修复和编写代码。Witlet 可离线使用，会为回答中的代码着色，你的源代码会留在你的 Mac 上。',
        title: '你的 Mac 上的离线编程助手',
        intro:
          '“代码帮助”是 Witlet 内置的六个助手之一。粘贴代码，让它解释、修复或编写。模型在你的 Mac 上运行，所以你的源代码不会发送到任何地方。',
        purpose: '解释、修复和编写代码',
        behaviour: '它得到的指示是：细心谨慎，简要说明修复之处，并给出代码。',
        limits: '在 8 GB 内存的 Mac 上，它适合处理简短的片段。处理较大段的代码最好有 16 GB 或以上内存。Witlet 不会运行或测试代码。',
        faq: [
          {
            q: '我的代码会发送到服务器吗？',
            a: '不会。模型在你的 Mac 上运行，聊天也存储在那里。',
          },
          {
            q: '它能读取我的源文件吗？',
            a: '能。每条消息最多可附加三个文件，每个最大 25 MB。源代码、JSON 和日志文件会作为文本读取。',
          },
          {
            q: '它懂哪些编程语言？',
            a: '这取决于你选择的模型。Witlet 没有列出每个模型支持的语言。回答中的代码会按语言着色。',
          },
        ],
      },
    },
  },

  documents: {
    rows: {
      files: '文件类型',
      perMessage: '每条消息',
      models: '适用模型',
      read: '读取位置',
      cites: '回答会指出',
      kept: '聊天保留的内容',
      cannot: '无法读取',
    },
    perMessageValue: '最多 {count} 个文档，每个最大 {mb} MB',
    modelsValue: '所有模型，不限于能看图片的模型',
    readValue: '在你的 Mac 上。不会上传任何内容。',
    keptValue: '读取到的文本，而不是文件',
    cites: { page: '页码', section: '章节', row: '工作表和行' },
    steps: [
      '在 Witlet 中打开一个聊天。',
      '点按消息框中的回形针（Shift-Command-A），或把文件拖到消息框上，或在“访达”中拷贝文件后粘贴。',
      '提出你的问题。后续的追问会继续使用这个文档。',
      '你也可以在“访达”中选中文件，按住 Control 键点按，然后选取“服务” ▸ “就文件询问 Witlet”。',
    ],
    commonFaq: [
      {
        q: '我的文件会被上传吗？',
        a: '不会。Witlet 在你的 Mac 上把文件转成文本，负责回答的模型也在你的 Mac 上运行。聊天保留的是文本，而不是文件。',
      },
      {
        q: '文档可以有多长？',
        a: '单个文件最大 25 MB，一条消息最多可包含三个文件。长文档会被切分成多个部分，只有与每个问题最相关的部分会交给模型。出现这种情况时，上下文用量指示会显示出来。',
      },
    ],
    items: {
      pdf: {
        label: 'PDF',
        metaTitle: 'Mac 离线 AI PDF 问答 — Witlet',
        description:
          '用在你的 Mac 上运行的 AI 模型就 PDF 提问。Witlet 在本地读取文件，不上传任何内容，回答会指出内容所在的页码。',
        title: '在你的 Mac 上离线就 PDF 提问',
        intro: 'Witlet 在你的 Mac 上读取 PDF，让你就其内容提问。文件不会上传，回答会指出内容出自哪一页。',
        cannot: '受密码保护的 PDF。请移除密码，然后重新附加文件。',
        faq: [
          {
            q: '它能读取扫描版 PDF 吗？',
            a: '能。扫描页面会在你的 Mac 上通过文字识别来读取。如果识别不出任何文字，Witlet 会告诉你。',
          },
          {
            q: '它能打开有密码的 PDF 吗？',
            a: '不能。请先移除密码，然后重新附加文件。',
          },
        ],
      },
      'scanned-pdf': {
        label: '扫描版 PDF',
        metaTitle: 'Mac 离线扫描版 PDF 问答 — Witlet',
        description:
          'Witlet 在你的 Mac 上通过文字识别读取扫描版 PDF 的页面，再用本地 AI 模型回答有关的问题。不会上传任何内容。',
        title: '离线就扫描版 PDF 提问',
        intro:
          '扫描版 PDF 里存的是页面的图片，而不是文本。Witlet 在你的 Mac 上识别其中的文字，然后让你就这些内容提问。不会向识别服务发送任何内容。',
        cannot: '识别不出任何文字的扫描件，比如空白页或没有文字的图片。遇到这种情况，Witlet 会告诉你。',
        faq: [
          {
            q: '扫描件会发送给识别服务吗？',
            a: '不会。文字是在你的 Mac 上识别的。',
          },
          {
            q: '需要用能看图片的模型吗？',
            a: '不需要。扫描页面会先转成文本，所以每个模型都可以用。',
          },
        ],
      },
      word: {
        label: 'Word',
        metaTitle: 'Mac 离线 Word 文稿问答 — Witlet',
        description:
          '用在你的 Mac 上运行的 AI 模型就 Word 文件（.docx 或 .doc）提问。Witlet 在本地读取文件，回答会指出内容所在的章节。',
        title: '在你的 Mac 上离线就 Word 文稿提问',
        intro:
          'Witlet 在你的 Mac 上读取 Word 文件，包括 .docx 和较旧的 .doc，让你就其内容提问。这不需要安装 Word，文件也不会上传。',
        cannot: 'Word 文件没有已知的限制。如果文件中没有可读取的文本，Witlet 会告诉你。',
        faq: [
          {
            q: '需要安装 Microsoft Word 吗？',
            a: '不需要。Witlet 自己读取文件。',
          },
          {
            q: '它会改动我的文稿吗？',
            a: '不会。Witlet 只读取文件。要使用某个回答，请拷贝它并粘贴到你的文稿中。',
          },
        ],
      },
      excel: {
        label: 'Excel',
        metaTitle: 'Mac 离线 Excel 文件问答 — Witlet',
        description:
          '用在你的 Mac 上运行的 AI 模型就 Excel 工作簿（.xlsx）提问。Witlet 把每个工作表读成一个表格，所以回答可以指出具体的行。',
        title: '离线就 Excel 文件提问',
        intro:
          'Witlet 在你的 Mac 上读取 Excel 工作簿（.xlsx），每个工作表读成一个表格，让你就其内容提问。回答可以指出内容出自哪个工作表的哪一行。',
        cannot:
          '较旧的 .xls 格式和 Numbers 文件。请把 .xls 文件另存为 .xlsx 或 CSV。在 Numbers 中，选取“文件” ▸ “导出为” ▸ Excel 或 CSV。',
        faq: [
          {
            q: '它能读取 .xls 或 Numbers 文件吗？',
            a: '不能。请把 .xls 文件另存为 Excel 工作簿（.xlsx）或 CSV。在 Numbers 中，选取“文件” ▸ “导出为” ▸ Excel 或 CSV，然后附加导出的文件。',
          },
          {
            q: '它能帮我算数吗？',
            a: '它可以回答有关表格的问题，但模型可能会算错。合计数请在你的电子表格中核对。',
          },
        ],
      },
      csv: {
        label: 'CSV',
        metaTitle: 'Mac 离线 CSV 文件问答 — Witlet',
        description:
          '用在你的 Mac 上运行的 AI 模型就 CSV 或 TSV 文件提问。Witlet 在本地把它读成表格，回答可以指出具体的行。',
        title: '离线就 CSV 文件提问',
        intro:
          'Witlet 在你的 Mac 上把 CSV 和 TSV 文件读成表格，让你就其内容提问。回答可以指出内容出自哪一行，文件不会上传。',
        cannot: 'CSV 和 TSV 文件没有已知的限制。如果文件中没有可读取的文本，Witlet 会告诉你。',
        faq: [
          {
            q: '它也能读取制表符分隔的文件吗？',
            a: '能。逗号分隔（.csv）和制表符分隔（.tsv）的文件都会读成表格。',
          },
          {
            q: '它能帮我算数吗？',
            a: '它可以回答有关表格的问题，但模型可能会算错。合计数请在电子表格中核对。',
          },
        ],
      },
      markdown: {
        label: 'Markdown',
        metaTitle: 'Mac 离线 Markdown 笔记问答 — Witlet',
        description:
          '用在你的 Mac 上运行的 AI 模型就 Markdown 文件提问。Witlet 在本地读取 .md 文件，也可以把聊天导出为 Markdown。',
        title: '在你的 Mac 上离线就 Markdown 笔记提问',
        intro:
          'Witlet 在你的 Mac 上读取 Markdown 文件（.md 和 .markdown），让你就其内容提问。回答以带格式的文本呈现，聊天可以导出为 Markdown。',
        cannot: 'Markdown 文件没有已知的限制。如果文件中没有可读取的文本，Witlet 会告诉你。',
        faq: [
          {
            q: '可以把回答存成 Markdown 吗？',
            a: '可以。按 Shift-Command-E 将聊天导出为 Markdown。文件带有 YAML front matter，其中包含标题、模型和日期。',
          },
          {
            q: '可以附加多少个 Markdown 文件？',
            a: '每条消息最多三个，每个最大 25 MB。',
          },
        ],
      },
      text: {
        label: '纯文本',
        metaTitle: 'Mac 离线文本和日志文件问答 — Witlet',
        description:
          '用在你的 Mac 上运行的 AI 模型就纯文本和日志文件提问。Witlet 在本地读取它们，不会上传任何内容。',
        title: '离线就文本或日志文件提问',
        intro:
          'Witlet 在你的 Mac 上读取纯文本和日志文件，让你就其内容提问。不会上传任何内容，所以含有私人信息的日志会留在你的 Mac 上。',
        cannot: '文本文件没有已知的限制。如果文件中没有可读取的文本，Witlet 会告诉你。',
        faq: [
          {
            q: '它能读取很长的日志吗？',
            a: '单个文件最大 25 MB。长文件会被切分成多个部分，只有与你的问题最相关的部分会交给模型，所以请说明你要问的是哪个错误或哪个时间。',
          },
          {
            q: '没有文件，可以直接粘贴文本吗？',
            a: '可以。把它粘贴到消息框中，或在其他 App 中选中它，然后选取“服务” ▸ “询问 Witlet”。',
          },
        ],
      },
      code: {
        label: '代码和 JSON',
        metaTitle: 'Mac 离线代码和 JSON 文件问答 — Witlet',
        description:
          '用在你的 Mac 上运行的 AI 模型就源代码和 JSON 文件提问。Witlet 在本地读取它们，所以你的代码不会发送到任何地方。',
        title: '离线就代码和 JSON 文件提问',
        intro:
          'Witlet 在你的 Mac 上把源代码和 JSON 文件作为文本读取，让你就其内容提问。模型在本地运行，所以你的代码不会发送到服务器。',
        cannot: 'Witlet 只读取代码，不会运行或测试代码。',
        faq: [
          {
            q: '可以附加多少个文件？',
            a: '每条消息最多三个，每个最大 25 MB。',
          },
          {
            q: '回答中的代码会高亮显示吗？',
            a: '会。回答中的代码会按语言着色，并带有一个拷贝按钮。',
          },
        ],
      },
      html: {
        label: 'HTML',
        metaTitle: 'Mac 离线 HTML 文件问答 — Witlet',
        description:
          '用在你的 Mac 上运行的 AI 模型就已存储的网页提问。Witlet 在本地读取 HTML 文件中的文本，不会上传任何内容。',
        title: '在你的 Mac 上离线就 HTML 文件提问',
        intro:
          'Witlet 在你的 Mac 上读取已存储的 HTML 文件中的文本，让你就其内容提问。脚本和样式会被略去，标题用来标出回答所指的章节。',
        cannot: '网址。Witlet 自己不会打开网页，所以请先把网页存储为文件。',
        faq: [
          {
            q: '可以给它一个网址吗？',
            a: '不可以。Witlet 不会打开网页。请把网页存储为 HTML 文件，或在浏览器中选中文本，然后选取“服务” ▸ “询问 Witlet”。',
          },
          {
            q: '它会读取网页上的图片吗？',
            a: '不会。它读取的是 HTML 文件中的文本。',
          },
        ],
      },
      rtf: {
        label: 'RTF',
        metaTitle: 'Mac 离线 RTF 文稿问答 — Witlet',
        description:
          '用在你的 Mac 上运行的 AI 模型就 RTF 和 RTFD 文稿提问。Witlet 在本地读取它们，不会上传任何内容。',
        title: '在你的 Mac 上离线就 RTF 文稿提问',
        intro: 'Witlet 在你的 Mac 上读取多信息文本文稿（.rtf 和 .rtfd），让你就其内容提问。文件不会上传。',
        cannot: 'RTF 文件没有已知的限制。如果文件中没有可读取的文本，Witlet 会告诉你。',
        faq: [
          {
            q: '它也能读取 .rtfd 文件吗？',
            a: '能。.rtf 和 .rtfd 文稿 Witlet 都能读取。',
          },
          {
            q: '它会改动我的文稿吗？',
            a: '不会。Witlet 只读取文件。',
          },
        ],
      },
    },
  },

  features: {
    items: {
      'quick-ask': {
        label: 'Quick Ask',
        metaTitle: 'Mac 任意 App 中离线问 AI：Quick Ask — Witlet',
        description:
          '在任何 Mac App 中选中文本，通过“服务”菜单或快捷键就它向 Witlet 提问。一个小面板会在你的 Mac 上给出回答。',
        title: '用 Quick Ask 在任何 Mac App 中提问',
        intro:
          'Quick Ask 是一个小面板，会在你正在使用的 App 上方打开。选中文本，提一个问题或选择一个快捷操作，你的 Mac 上的模型就会回答。除非你要求，否则面板中的内容不会存储。',
        rows: [
          ['打开方式', 'Control-Option-Command-空格键，在任何地方都可以，全屏 App 上方也行'],
          ['从选中的文本', '“服务” ▸ “询问 Witlet”，或“服务” ▸ “用 Witlet 总结”'],
          ['从“访达”中的文件', '“服务” ▸ “就文件询问 Witlet”'],
          ['快捷操作', '“总结”“解释”“要点”“起草回复”（Command-1 至 Command-4）'],
          ['存储的内容', '不存储任何内容，除非你选取“在 Witlet 中继续”。面板隐藏 10 分钟后会被清空。'],
          ['权限', '不需要额外的权限'],
        ],
        steps: [
          '在“邮件”、Safari 浏览器或任何其他 App 中选中文本。',
          '按住 Control 键点按所选内容，然后选取“服务” ▸ “询问 Witlet”，或按 Control-Option-Command-空格键。',
          '输入问题，或选择一个快捷操作，比如“总结”或“起草回复”。',
          '按 Shift-Command-C 拷贝回答，或选取“在 Witlet 中继续”，把它存储为聊天。',
        ],
        faq: [
          {
            q: '可以更改键盘快捷键吗？',
            a: '可以。打开 Witlet ▸ “设置” ▸ Quick Ask 即可更改或关闭它。如果按键已被占用，Witlet 会告诉你，并保留原来的按键。',
          },
          {
            q: 'Witlet 需要保持打开吗？',
            a: '快捷键开启时，Witlet 在最后一个窗口关闭后仍会继续运行。你还可以在“设置” ▸ Quick Ask 中让它在你登录时打开。',
          },
          {
            q: '选中的文本会发送到别处吗？',
            a: '不会。macOS 在你的 Mac 上把所选内容交给 Witlet，负责回答的模型也在那里运行。',
          },
        ],
      },
      dictation: {
        label: '听写',
        metaTitle: 'Mac 离线 AI 聊天语音听写 — Witlet',
        description:
          '在 Mac 版 Witlet 中说出你的消息。语音只在你的 Mac 上识别，不会转交服务器处理；在你发送消息之前，不会发送任何内容。',
        title: '在你的 Mac 上听写消息',
        intro:
          '在 Witlet 中，你可以说出消息，由它替你转成文字。识别必须在你的 Mac 上进行。如果你的 Mac 无法在本机识别你的语言，Witlet 会告诉你，并且不会把音频发送到任何地方。',
        rows: [
          ['开始方式', '消息框中的麦克风，或 Shift-Command-D'],
          ['识别位置', '只在你的 Mac 上'],
          ['文字去向', '停止时放入消息框中光标所在的位置'],
          ['保留的内容', '你发送的文本。不保留录音。'],
          ['取消', '按 Esc 键丢弃听写内容'],
          ['权限', '第一次使用时，macOS 会请求使用麦克风和语音识别'],
        ],
        steps: [
          '点按消息框中的麦克风，或按 Shift-Command-D。',
          '第一次使用时，在 macOS 询问时允许使用麦克风和语音识别。',
          '开始说话。文字会随着你说话显示出来。',
          '停止后，文字会放入消息框。可以先修改，然后发送。',
        ],
        faq: [
          {
            q: '我的声音会发送到服务器吗？',
            a: '不会。语音在你的 Mac 上识别，不会转交服务器处理。如果你的 Mac 无法在设备上识别你的语言，这种语言就不能使用听写。',
          },
          {
            q: '会保留录音吗？',
            a: '不会。文字会放入消息框，音频不会保留。',
          },
          {
            q: '听写无法开始。应该检查什么？',
            a: '请在“系统设置”中检查 Witlet 是否已获准使用麦克风和语音识别。消息框会说明哪一项没有开启，并且可以打开“系统设置”。',
          },
        ],
      },
      pictures: {
        label: '图片',
        metaTitle: 'Mac 离线 AI 看图提问 — Witlet',
        description:
          '在 Mac 版 Witlet 中使用能看图片的模型时，每条消息最多可附加四张图片。图片在你的 Mac 上缩小并存储，绝不上传。',
        title: '用能看图片的模型就图片提问',
        intro:
          'Witlet 中的一些模型能看图片，也能读文本。附加一张照片、截屏或示意图，然后就它提问。图片会留在你的 Mac 上。',
        rows: [
          ['需要', '模型列表中标有“文本和图片”的模型'],
          ['每条消息', '最多 4 张图片'],
          ['添加方式', '回形针（Shift-Command-A）、粘贴，或拖到消息框上'],
          ['处理方式', '在你的 Mac 上缩小，并作为较小的 JPEG 与聊天一起存储'],
          ['上传', '绝不上传'],
        ],
        steps: [
          '打开“窗口” ▸ “模型”（Shift-Command-M），下载一个标有“文本和图片”的模型。',
          '在使用该模型的聊天中，点按回形针，或把图片粘贴或拖到消息框上。',
          '就这张图片提出你的问题。',
        ],
        faq: [
          {
            q: '哪些模型能看图片？',
            a: '模型列表中标有“文本和图片”的模型。本网站的模型指南会说明每个模型能否看图片。',
          },
          {
            q: '使用仅文本的模型会怎样？',
            a: '仅文本的模型不能看图片。Witlet 会像处理文档那样，在你的 Mac 上把图片中的文字读成文本，所以你仍然可以就这些文字提问。',
          },
          {
            q: '我的图片会被上传吗？',
            a: '不会。图片在你的 Mac 上缩小，并与那个聊天一起存储。',
          },
        ],
      },
      export: {
        label: '共享与导出',
        metaTitle: 'AI 聊天导出为 Markdown、PDF 或文本 — Witlet',
        description:
          '将 Witlet 聊天以纯文本、Markdown 或分页 PDF 的形式存储或共享，或把所有聊天导出到一个文件中。导出在你的 Mac 上完成。',
        title: '将聊天导出为 Markdown、PDF 或纯文本',
        intro:
          '只有在你要求时，Witlet 才会共享或导出聊天。单个聊天可以选择纯文本、Markdown 或 PDF，也可以把所有聊天存储到一个文件中。',
        rows: [
          ['格式', '纯文本、Markdown 和 PDF'],
          ['快捷键', 'Shift-Command-E 将聊天导出为 Markdown'],
          ['导出内容包括', '标题、模型、日期和消息数量'],
          ['Markdown', 'YAML front matter；如果你选择，图片也会写入文件'],
          ['PDF', '分页（按地区使用 Letter 或 A4），包含带格式的回答、着色的代码、图片和页码'],
          ['一次导出全部', '“文件” ▸ “导出所有聊天”会把所有聊天存储到一个 .witletexport 文件中'],
        ],
        steps: [
          '打开你想保留的聊天。',
          '点按工具栏中的“共享”按钮，或选取“聊天” ▸ “导出聊天”。',
          '选择纯文本、Markdown 或 PDF，然后选择存储位置或共享对象。',
          '要获得全部内容的副本，请选取“文件” ▸ “导出所有聊天”。',
        ],
        faq: [
          {
            q: '导出的聊天会去哪里？',
            a: '导出会把文件存储到你选择的位置。共享会把聊天交给你在 macOS 共享菜单中选择的 App 或联系人。这两种情况下，Witlet 都不会收到聊天内容。',
          },
          {
            q: '回答还在写的时候可以导出吗？',
            a: '请等回答写完。之后就可以导出聊天了。',
          },
          {
            q: '可以备份我的所有聊天吗？',
            a: '可以。“文件” ▸ “导出所有聊天”会把所有聊天连同其中的图片和文档的文本存储到一个文件中。',
          },
        ],
      },
      assistants: {
        label: '你自己的助手',
        metaTitle: 'Mac 上创建自己的离线 AI 助手 — Witlet',
        description:
          '在 Mac 版 Witlet 中，你想创建多少个助手都可以，每个都有名称、图标和你自己的指示。它们在你的 Mac 上运行，可搭配任何已下载的模型。',
        title: '在 Witlet 中创建你自己的助手',
        intro:
          '除了六个内置助手，Witlet 还让你创建自己的助手。给它一个名称、一个图标和一些指示，然后在聊天中选择它。Witlet 总会在你的指示后加上它的安全准则。',
        rows: [
          ['数量', '想创建多少都可以'],
          ['每个助手都有', '名称、图标和你自己的指示'],
          ['位置', '“设置” ▸ “助手”，或聊天中的“新建助手”'],
          ['选择助手', '新聊天工具栏中的助手按钮，或 Option-Command-A'],
          ['起点', '任何助手都可以复制，包括内置助手'],
          ['总会加上', 'Witlet 的安全准则'],
        ],
        steps: [
          '打开 Witlet ▸ “设置” ▸ “助手”，然后选取“新建助手”。',
          '给它一个名称和一个图标，并写下你希望它做什么。',
          '开始一个新聊天，点按工具栏中的助手按钮，然后选择它。',
          '发出第一条消息后，这个聊天的助手就固定下来了。它也会成为新聊天和 Quick Ask 的默认助手。',
        ],
        faq: [
          {
            q: '如果我编辑或删除助手，聊天会怎样？',
            a: '编辑助手后，所有使用它的聊天中，它之后的回答都会随之改变。删除助手后，它的聊天会保留，之后由默认助手来回答。',
          },
          {
            q: '可以在内置助手的基础上创建吗？',
            a: '可以。复制六个内置助手中的任何一个，然后修改副本。',
          },
          {
            q: '我的指示会离开我的 Mac 吗？',
            a: '不会。助手与你的聊天一起存储在你的 Mac 上。',
          },
        ],
      },
      projects: {
        label: '项目',
        metaTitle: 'Mac 上用项目整理 AI 聊天 — Witlet',
        description:
          '用项目把相关的 Witlet 聊天放在一起：项目是边栏中有名称的文件夹，有自己的图标；如果你愿意，还可以为其中的新聊天设定专属助手。',
        title: '用项目整理聊天',
        intro:
          '项目是 Witlet 边栏中一个有名称的文件夹，用来放相关的聊天。它位于已置顶的聊天和按日期排列的聊天之间，并且可以为新聊天设定自己的助手。',
        rows: [
          ['项目包含', '名称、图标，还可以选择其中的新聊天默认使用的助手'],
          ['创建项目', '“新建项目”（Control-Command-N），或边栏中的文件夹按钮'],
          ['移动聊天', '聊天菜单中的“移到项目”（Option-Command-P），或把聊天拖到项目上'],
          ['撤销', '每次移动都可以撤销'],
          ['删除', '保留项目中的聊天，或将它们一并删除'],
        ],
        steps: [
          '按 Control-Command-N，或点按边栏中的文件夹按钮。',
          '给项目一个名称和一个图标。如果需要，为其中的新聊天选择一个助手。',
          '把聊天拖到项目上，或使用聊天菜单中的“移到项目”。',
          '点按项目标题上的加号按钮，在项目中开始聊天。',
        ],
        faq: [
          {
            q: '删除项目时，其中的聊天会怎样？',
            a: '由你决定。可以删除项目但保留其中的聊天（此操作可以撤销），也可以将聊天一并删除。',
          },
          {
            q: '搜索还能找到项目中的聊天吗？',
            a: '能。搜索会展开含有匹配结果的项目，搜索项目名称则会找到其中的所有聊天。',
          },
          {
            q: '置顶或归档的聊天会脱离所属项目吗？',
            a: '不会。置顶和归档的聊天仍留在原来的项目中。',
          },
        ],
      },
      offline: {
        label: '离线与私密',
        metaTitle: 'Mac 离线 AI 聊天，飞行模式也能用 — Witlet',
        description:
          '下载一次模型后，Witlet 无需联网即可在你的 Mac 上聊天。聊天、文档、图片和听写内容都留在你的 Mac 上。无需账户。',
        title: '在你的 Mac 上离线使用的 AI 聊天',
        intro:
          'Witlet 只需下载一次 AI 模型，之后就在你的 Mac 上运行它。打开飞行模式，聊天照样回答。你的聊天、文档、图片和听写内容都留在你的 Mac 上，而且没有账户。',
        rows: [
          ['聊天', '在你的 Mac 上运行，在飞行模式下也可以'],
          ['账户', '无'],
          ['留在你的 Mac 上', '聊天、文档、图片、从其他 App 发来的文本，以及听写内容'],
          ['使用网络的情况', '下载你选择的模型，以及每天最多一次获取一份经过签名的小型模型列表，以及你使用“帮助与支持”时'],
          ['模型来源', 'Hugging Face，锁定在固定版本，下载后会经过检查'],
          ['删除全部内容', '“设置” ▸ “通用” ▸ “删除所有数据”，它会让你先导出聊天'],
        ],
        steps: [
          '从 Mac App Store 获取 Witlet 并完成设置，设置过程会下载一个模型。',
          '关闭 Wi-Fi，或打开飞行模式。',
          '继续聊天。聊天中会显示“离线，任何内容都不会离开你的 Mac”。',
        ],
        faq: [
          {
            q: 'Witlet 什么时候会使用互联网？',
            a: '下载你选择的模型时；另外，如果你在线，每天最多一次获取一份经过签名的小型模型列表。这个请求不会发送任何有关你或你的 Mac 的信息。隐私政策、使用条款和支持页面的链接会在浏览器中打开。打开“帮助与支持”后，它会联网发送你的报告并获取回复。',
          },
          {
            q: '这和在线聊天机器人有什么不同？',
            a: '在线聊天机器人在别人的电脑上运行，所以你输入的内容会离开你的 Mac。Witlet 在你的 Mac 上运行模型，下载完成后无需联网即可使用。',
          },
          {
            q: '我的聊天保存在哪里？',
            a: '在你的 Mac 上，在 App 内部。Witlet 不会上传它们，也不会同步它们。删除聊天会将它从 App 中移除。',
          },
        ],
      },
    },
  },
};
