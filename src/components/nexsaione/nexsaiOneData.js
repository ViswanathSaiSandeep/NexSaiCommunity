export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.nexsai.one';

export const HERO_BUBBLES = {
  paris: [
    'Greetings cost 0 NEX.',
    'Article summaries cost 1 NEX.',
    'Add Web Search or Thinking up to 6 NEX.'
  ],
  nex: [
    '+50 Free Launch NEX on signup.',
    'Monthly plan NEX spends first.',
    'Invite a friend for +25 lifetime NEX each.'
  ]
};

export const HERO_SPACE_PREVIEWS = [
  {
    id: 'home',
    label: 'Home',
    title: "Today's Brief",
    badge: '50 launch NEX',
    line: 'Your daily AI brief, quick actions, and active NEX streak.',
    accent: 'cobalt'
  },
  {
    id: 'news',
    label: 'News',
    title: 'AI & Tech Briefings',
    badge: '1 NEX summary',
    line: 'Six curated tech topics with progress tracking and 1-tap PARIS summaries.',
    accent: 'sky'
  },
  {
    id: 'tools',
    label: 'Tools',
    title: 'AI Tools Directory',
    badge: '7 workflows',
    line: 'Ratings, pros, cons, and alternatives to pick the right AI tool fast.',
    accent: 'emerald'
  },
  {
    id: 'labs',
    label: 'Labs',
    title: 'Labs, Prompts & Quizzes',
    badge: '+100 XP labs',
    line: 'Step-by-step builds with Lab Tutor AI, Before/After prompts, and quizzes.',
    accent: 'violet'
  },
  {
    id: 'learn',
    label: 'Learn',
    title: 'NEXSAI Learn',
    badge: '+25 XP checks',
    line: 'Six structured AI courses with ArXiv papers and inline concept checks.',
    accent: 'cobalt'
  }
];

export const PARIS_THINKING_LEVELS = [
  { id: 'off', label: 'Off', cost: 0, tierNote: 'Free' },
  { id: 'low', label: 'Low', cost: 1, tierNote: 'Spark' },
  { id: 'medium', label: 'Med', cost: 2, tierNote: 'Spark' },
  { id: 'high', label: 'High', cost: 3, tierNote: 'Spark' },
  { id: 'max', label: 'Max', cost: 4, tierNote: 'Pro' }
];

export const PARIS_TONES = ['Professional', 'Casual', 'Concise', 'Detailed', 'Creative'];

export const PARIS_DEMO_PROMPTS = [
  {
    id: 'summary',
    label: 'Summarize',
    metaLabel: 'News Briefing · Grounded Summary',
    prompt: 'Summarize today\'s on-device AI runtime update.',
    supportsOptions: true,
    outputType: 'list',
    title: 'Grounded Briefing Summary',
    toneReplies: {
      Professional: [
        'Unified NPU and GPU memory lowers weight copy overhead on Android.',
        'Pre-compiled shaders prevent cold-start latency on first inference.',
        'Standard runtime APIs add local fallback without breaking existing pipelines.'
      ],
      Casual: [
        'Android phones can now share NPU and GPU memory so AI starts up faster.',
        'Shaders cache ahead of time, meaning no awkward lag on your first prompt.',
        'Developers keep their usual APIs and get local fallback for free.'
      ],
      Concise: [
        'Shared NPU/GPU memory cuts copy overhead.',
        'Ahead-of-time shaders remove first-prompt lag.',
        'Local fallback works via standard APIs.'
      ],
      Detailed: [
        'Shared NPU-GPU buffers eliminate duplicate tensor copies across flagship Android SoCs.',
        'Pre-warmed Vulkan and NNAPI shader caches drop cold-start latency on initial queries.',
        'Existing runtime integrations gain graceful offline fallback via standard SDK hooks.'
      ],
      Creative: [
        'Think of NPU and GPU memory now sharing one workbench instead of passing boxes across rooms.',
        'Shaders warm up before you tap send, so your first question lands instantly.',
        'Apps keep their familiar controls while quietly gaining an offline engine.'
      ]
    },
    webExtra: 'Grounded with Android Neural Runtime release notes.',
    thinkingExtra: 'Added quantization and thermal trade-off notes.'
  },
  {
    id: 'compare',
    label: 'Compare',
    metaLabel: 'Adaptive UI Card · Comparison',
    prompt: 'Compare Spark and Pro thinking modes for daily study.',
    supportsOptions: true,
    outputType: 'compare',
    title: 'Spark vs Pro Comparison',
    items: [
      {
        name: 'Spark',
        meta: '50 NEX / mo',
        points: ['Low, Med & High Thinking', '100% ad-free flow']
      },
      {
        name: 'Pro',
        meta: '100 NEX / mo',
        points: ['Max Thinking depth', '2x Daily Quiz XP boost']
      }
    ],
    toneNotes: {
      Professional: 'Pick Spark for steady daily study, or Pro for Max reasoning and 2x XP.',
      Casual: 'Spark covers everyday study; go Pro if you want Max thinking and double quiz XP.',
      Concise: 'Spark: 50 NEX + High Think. Pro: 100 NEX + Max Think + 2x XP.',
      Detailed: 'Spark unlocks 50 monthly NEX and Low-to-High Thinking; Pro doubles credits to 100, unlocks Max Thinking, and adds 2x Quiz XP.',
      Creative: 'Spark is your daily notebook; Pro is the full research lab with double XP speed.'
    },
    webExtra: 'Verified against live in-app INR plan definitions.',
    thinkingExtra: 'Factored 30-day monthly spend priority over lifetime top-ups.'
  },
  {
    id: 'greeting',
    label: 'Say Hi',
    metaLabel: 'Instant Greeting · Zero Cost',
    prompt: 'Hi PARIS',
    supportsOptions: false,
    outputType: 'text',
    title: 'Instant Greeting',
    toneText: {
      Professional: 'Hello! Ready to summarize news, compare AI tools, or guide a lab?',
      Casual: 'Hey there! What AI topic or tool should we jump into today?',
      Concise: 'Hi! Pick a news brief, tool, or lab to get started.',
      Detailed: 'Welcome back! Ask about today\'s briefings, explore AI tools, or open a hands-on lab.',
      Creative: 'Hey! Fresh briefings, smart tools, and hands-on labs are lined up whenever you are.'
    },
    note: 'Simple greetings reply right away at 0 NEX without spending credits.'
  }
];

export const PARIS_HIGHLIGHTS = [
  {
    id: 'adaptive',
    tone: 'cobalt',
    title: 'Structured UI cards, not text walls',
    body: 'Streams tables, side-by-side comparisons, code blocks, steps, and sources.'
  },
  {
    id: 'contextual',
    tone: 'sky',
    title: 'Built into every workspace',
    body: 'Open PARIS inside any news article, AI tool, lab session, prompt, or course.'
  },
  {
    id: 'protected',
    tone: 'emerald',
    title: 'Server-verified with auto-refunds',
    body: 'Runs on Gemini 3.5 Flash Lite and refunds NEX automatically if a call fails.'
  }
];

export const APP_FEATURES = [
  {
    id: 'news',
    title: 'NEXSAI News',
    body: 'Six curated tech topics with reading progress, bookmarks, and 1-tap PARIS summaries.'
  },
  {
    id: 'tools',
    title: 'NEXSAI Tools',
    body: 'Vetted AI tools across seven categories with ratings, pros, cons, and alternatives.'
  },
  {
    id: 'labs',
    title: 'NEXSAI Labs',
    body: 'Guided +100 XP hands-on builds with Lab Tutor AI, daily quizzes, and starter kits.'
  },
  {
    id: 'prompts',
    title: 'NEXSAI Prompts',
    body: 'Before/After prompt playbooks and reusable templates ready to copy or test.'
  },
  {
    id: 'learn',
    title: 'NEXSAI Learn',
    body: 'Six structured AI tracks with ArXiv papers and +25 XP concept checks.'
  },
  {
    id: 'paris',
    title: 'PARIS AI',
    body: 'Built-in assistant inside every screen, formatting answers as clean UI cards.'
  },
  {
    id: 'streak',
    title: 'NEXSAI Streak',
    body: 'Build streaks up to 100 days by reading news, finishing labs, quizzing, or asking PARIS daily.'
  }
];

export const APP_SPACES = APP_FEATURES;

export const NEX_MECHANICS = [
  {
    title: 'Monthly plan NEX spends first',
    body: 'Spark (50/mo) and Pro (100/mo) cover each 30-day cycle before touching top-ups.'
  },
  {
    title: 'Lifetime Top-Up NEX stays forever',
    body: 'Welcome credits, referral bonuses, and top-up packs never expire.'
  },
  {
    title: 'Refer friends for +25 NEX each',
    body: 'Friends get +25 on signup. You earn +10 on Day 1, +10 on Day 3, and +5 on Day 5.'
  },
  {
    title: 'Build NEX Streaks up to 100 days',
    body: 'Read news, explore tools, finish labs, quiz, learn, or ask PARIS daily.'
  }
];

export const SUBSCRIPTION_PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: '₹0',
    period: '/ month',
    status: 'Available now',
    summary: 'Full News, Tools, Labs, Learn, and Quizzes.',
    bullets: [
      '+50 Free Launch NEX welcome credit',
      'Interstitial ads only (4-min cooldown)',
      'Zero banners and zero reading interruptions'
    ]
  },
  {
    id: 'spark',
    name: 'Spark',
    price: '₹49',
    period: '/ month',
    status: 'Coming soon',
    summary: 'Ad-free reading with monthly NEX and Thinking.',
    bullets: [
      '50 monthly PARIS AI NEX (30-day cycle)',
      '100% ad-free across the whole app',
      'Thinking Mode (Low, Med & High) + downloads'
    ]
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '₹99',
    period: '/ month',
    status: 'Coming soon',
    summary: 'Maximum reasoning depth and accelerated XP.',
    bullets: [
      '100 monthly PARIS AI NEX (30-day cycle)',
      'Max Thinking Mode + 100% ad-free flow',
      '2x Quiz XP boost, cheatsheets & 4K packs'
    ]
  }
];

export const TOPUP_PACKS = [
  { id: 'pack_50', credits: 50, price: '₹29', rate: '₹0.58 / NEX' },
  { id: 'pack_100', credits: 100, price: '₹69', rate: '₹0.69 / NEX' },
  { id: 'pack_250', credits: 250, price: '₹149', rate: '₹0.60 / NEX' },
  { id: 'pack_500', credits: 500, price: '₹249', rate: '₹0.50 / NEX' }
];

export const FAQ_ITEMS = [
  {
    id: 'free-launch',
    q: 'What is free right now?',
    a: 'All five spaces (Home, News, Tools, Labs, and Learn), Daily Quizzes, and NEX Streaks are free, plus a one-time +50 Launch NEX welcome credit. Free uses interstitial ads on a 4-minute cooldown with zero banners.'
  },
  {
    id: 'paris-cost',
    q: 'How much NEX does PARIS AI cost per prompt?',
    a: 'Greetings cost 0 NEX, and summaries or standard chat cost 1 NEX. Web Search adds +2 NEX, and Thinking Mode costs 1 to 4 NEX (Low, Med, High on Spark/Pro; Max on Pro), up to 6 NEX total.'
  },
  {
    id: 'bucket-priority',
    q: 'How do Monthly and Top-Up NEX work together?',
    a: 'Monthly subscription NEX spends first over its 30-day cycle. Your Top-Up NEX, including launch and referral rewards, stays untouched until monthly credits reach zero and never expires.'
  },
  {
    id: 'plans-coming-soon',
    q: 'When do Spark, Pro, and Top-Up packs launch?',
    a: 'Paid plans (Spark ₹49, Pro ₹99) and lifetime Top-Up packs (₹29 to ₹249) are marked Coming Soon in-app during the launch offer and will bill in INR via Google Play.'
  },
  {
    id: 'referrals-streak',
    q: 'How do referrals and NEX Streaks work?',
    a: 'Friends receive +25 Top-Up NEX on signup, and you earn +10 on Day 1, +10 on Day 3, and +5 on Day 5 within 7 days. Daily app activity unlocks streak milestones up to 100 days.'
  },
  {
    id: 'billing-deletion',
    q: 'How do refunds and account deletion work?',
    a: 'Failed PARIS AI requests refund NEX automatically. Google Play subscriptions cancel anytime via Play Store. Deleting your NEXSAI One account does not auto-cancel Play billing.'
  }
];

export const LEGAL_LINKS = [
  { href: '/nexsaione/privacypolicy', label: 'Privacy Policy' },
  { href: '/nexsaione/terms&conditions', label: 'Terms & Conditions' },
  { href: '/nexsaione/delete-account', label: 'Account Deletion' }
];
