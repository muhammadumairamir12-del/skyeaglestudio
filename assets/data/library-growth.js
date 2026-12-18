// DoorSkill 10-Skill Content Library — Part 3: Digital Marketing, Freelancing, Business, English
// All imported courses default to status: 'draft' until reviewed and published by Admin.

export const GROWTH_COURSES = [
  // ══ 6. DIGITAL MARKETING ═══════════════════════════════════════════
  {
    id: 'mkt-beg-1',
    skillId: 'digital-marketing',
    skillName: 'Digital Marketing',
    categoryId: 'digital-marketing',
    title: 'Digital Marketing & SEO Fundamentals',
    description: 'Understand customer funnels, search intent, keyword research, and on-page SEO to attract organic traffic.',
    level: 'Beginner',
    order: 1,
    estimatedDuration: '4 hours',
    thumbnail: '📣',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'coreyhaines31/marketingskills; marketingtoolslist/awesome-marketing',
    sourceUrl: 'https://github.com/coreyhaines31/marketingskills',
    license: 'MIT',
    learningObjectives: [
      'Map the awareness → consideration → conversion funnel',
      'Research low-competition keywords matched to user search intent',
      'Write SEO-friendly title tags, meta descriptions, and H1/H2 headings'
    ],
    modules: [
      { id: 'mkt-beg-1-m1', title: 'Marketing Funnels & Search Intent', order: 1 },
      { id: 'mkt-beg-1-m2', title: 'Keyword Research & On-Page SEO', order: 2 }
    ],
    lessons: [
      {
        id: 'mkt-beg-1-l1', moduleId: 'mkt-beg-1-m1', moduleTitle: 'Marketing Funnels & Search Intent', order: 1, type: 'article',
        title: 'Matching Content to Search Intent',
        content: 'Every Google search has an intent: Informational ("how to learn python"), Commercial ("best free learning platforms"), or Transactional ("sign up"). Match your page format to what the searcher actually wants.'
      },
      {
        id: 'mkt-beg-1-l2', moduleId: 'mkt-beg-1-m2', moduleTitle: 'Keyword Research & On-Page SEO', order: 2, type: 'article',
        title: 'Titles, Meta Descriptions & Internal Links',
        content: 'Keep title tags 50–60 characters with the primary keyword early, write compelling 150–160 character descriptions, and link related pages with descriptive anchor text.'
      }
    ],
    exercises: [
      { id: 'mkt-beg-1-ex1', title: 'Keyword & Meta Rewrite', instructions: 'Pick 1 service page, choose a primary keyword, and write a 55-char title and 155-char meta description.' }
    ],
    quizzes: [
      { q: 'What is the ideal length range for a Google title tag?', options: ['10–20 chars', '50–60 chars', '150–200 chars', '500 chars'], ans: 1 }
    ],
    project: { title: 'Mini SEO Audit & Keyword Plan', description: 'Research 10 target keywords for a local or online brand and map each to a dedicated page.' },
    resourceLinks: [
      { title: 'Marketing Skills (MIT)', url: 'https://github.com/coreyhaines31/marketingskills' },
      { title: 'Awesome Marketing (MIT)', url: 'https://github.com/marketingtoolslist/awesome-marketing' }
    ]
  },
  {
    id: 'mkt-beg-2',
    skillId: 'digital-marketing',
    skillName: 'Digital Marketing',
    categoryId: 'digital-marketing',
    title: 'Content & Social Media Marketing Basics',
    description: 'Plan consistent content calendars, write engaging hooks, and grow organic reach across social channels.',
    level: 'Beginner',
    order: 2,
    estimatedDuration: '3.5 hours',
    thumbnail: '✍️',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'coreyhaines31/marketingskills',
    sourceUrl: 'https://github.com/coreyhaines31/marketingskills',
    license: 'MIT',
    learningObjectives: [
      'Build a weekly content pillar calendar (educate, proof, engage, offer)',
      'Repurpose one long-form guide into 5 social posts',
      'Track saves, shares, and click-throughs instead of vanity impressions'
    ],
    modules: [
      { id: 'mkt-beg-2-m1', title: 'Content Pillars & Hooks', order: 1 },
      { id: 'mkt-beg-2-m2', title: 'Repurposing & Distribution', order: 2 }
    ],
    lessons: [
      {
        id: 'mkt-beg-2-l1', moduleId: 'mkt-beg-2-m1', moduleTitle: 'Content Pillars & Hooks', order: 1, type: 'article',
        title: 'The 4 Content Pillars for Consistent Growth',
        content: 'Rotate between: (1) How-to tutorials, (2) Real case studies/proof, (3) Common mistakes/myths, and (4) Clear product/course invitations.'
      }
    ],
    exercises: [
      { id: 'mkt-beg-2-ex1', title: '7-Day Content Calendar', instructions: 'Draft a 7-day social plan for a free education brand with hooks and CTAs.' }
    ],
    quizzes: [
      { q: 'Which metric best indicates educational content resonated enough to revisit?', options: ['Saves and shares', 'Page load errors', 'Bounce rate 100%', 'Spam comments'], ans: 0 }
    ],
    project: { title: 'Multi-Channel Content Pack', description: 'Turn 1 educational article into 1 LinkedIn post, 1 X thread, and 1 short video script.' },
    resourceLinks: [
      { title: 'Marketing Skills — Copy & Social', url: 'https://github.com/coreyhaines31/marketingskills' }
    ]
  },
  {
    id: 'mkt-int-1',
    skillId: 'digital-marketing',
    skillName: 'Digital Marketing',
    categoryId: 'digital-marketing',
    title: 'Email Marketing & Conversion Copywriting',
    description: 'Build ethical email lists, write high-open welcome sequences, and optimize landing pages for conversions.',
    level: 'Intermediate',
    order: 3,
    estimatedDuration: '4.5 hours',
    thumbnail: '📧',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'coreyhaines31/marketingskills',
    sourceUrl: 'https://github.com/coreyhaines31/marketingskills',
    license: 'MIT',
    learningObjectives: [
      'Write benefit-driven headlines and clear landing page CTAs',
      'Design a 4-email welcome & onboarding sequence',
      'Improve conversion rate using social proof and objection handling'
    ],
    modules: [
      { id: 'mkt-int-1-m1', title: 'Landing Page CRO', order: 1 },
      { id: 'mkt-int-1-m2', title: 'Lifecycle Email Sequences', order: 2 }
    ],
    lessons: [
      {
        id: 'mkt-int-1-l1', moduleId: 'mkt-int-1-m1', moduleTitle: 'Landing Page CRO', order: 1, type: 'article',
        title: 'Above-the-Fold Clarity Beats Clever Slogans',
        content: 'Visitors should understand in 5 seconds: what you offer, who it helps, and what action to take next.'
      }
    ],
    exercises: [
      { id: 'mkt-int-1-ex1', title: '3-Email Welcome Sequence', instructions: 'Write subject lines and 120-word bodies for Day 0, Day 2, and Day 5 onboarding emails.' }
    ],
    quizzes: [
      { q: 'What is the #1 job of an above-the-fold hero section?', options: ['Hide the CTA', 'Communicate value clearly and offer a clear next step', 'Play loud auto-audio', 'List 20 unrelated links'], ans: 1 }
    ],
    project: { title: 'Lead Magnet + Welcome Funnel', description: 'Design a landing page wireframe and 4-part automated email welcome sequence.' },
    resourceLinks: [
      { title: 'Marketing Skills — Email & CRO (MIT)', url: 'https://github.com/coreyhaines31/marketingskills' }
    ]
  },
  {
    id: 'mkt-int-2',
    skillId: 'digital-marketing',
    skillName: 'Digital Marketing',
    categoryId: 'digital-marketing',
    title: 'Google Ads & Web Analytics',
    description: 'Plan search ad campaigns, structure ad groups by intent, tag UTM links, and measure ROI in analytics.',
    level: 'Intermediate',
    order: 4,
    estimatedDuration: '5 hours',
    thumbnail: '📊',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'coreyhaines31/marketingskills; marketingtoolslist/awesome-marketing',
    sourceUrl: 'https://github.com/marketingtoolslist/awesome-marketing',
    license: 'MIT',
    learningObjectives: [
      'Structure search campaigns with exact/phrase match and negative keywords',
      'Tag campaign URLs cleanly with utm_source, utm_medium, and utm_campaign',
      'Calculate CAC, CTR, conversion rate, and ROAS'
    ],
    modules: [
      { id: 'mkt-int-2-m1', title: 'Search Ads & Negative Keywords', order: 1 },
      { id: 'mkt-int-2-m2', title: 'UTM Tracking & Funnel Metrics', order: 2 }
    ],
    lessons: [
      {
        id: 'mkt-int-2-l1', moduleId: 'mkt-int-2-m1', moduleTitle: 'Search Ads & Negative Keywords', order: 1, type: 'article',
        title: 'Stopping Wasted Ad Spend with Negative Keywords',
        content: 'If you sell paid software, add "free" or "crack" as negative keywords. Align each ad group tightly to one landing page.'
      }
    ],
    exercises: [
      { id: 'mkt-int-2-ex1', title: 'UTM Tagging Sheet', instructions: 'Create 4 clean, lowercase UTM URLs for email, LinkedIn, YouTube, and search ads.' }
    ],
    quizzes: [
      { q: 'Why add negative keywords to a Google Ads campaign?', options: ['To block irrelevant searches that waste budget', 'To delete analytics', 'To slow page speed', 'To disable HTTPS'], ans: 0 }
    ],
    project: { title: 'Paid Search Campaign Blueprint', description: 'Build a campaign plan with 2 ad groups, 10 keywords, 5 negative keywords, and UTM tracking.' },
    resourceLinks: [
      { title: 'Awesome Marketing Tools (MIT)', url: 'https://github.com/marketingtoolslist/awesome-marketing' }
    ]
  },
  {
    id: 'mkt-adv-1',
    skillId: 'digital-marketing',
    skillName: 'Digital Marketing',
    categoryId: 'digital-marketing',
    title: 'Programmatic SEO, Schema & A/B Testing',
    description: 'Scale organic landing pages safely without thin content, implement Schema.org, and run valid A/B experiments.',
    level: 'Advanced',
    order: 5,
    estimatedDuration: '5.5 hours',
    thumbnail: '🔬',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'coreyhaines31/marketingskills',
    sourceUrl: 'https://github.com/coreyhaines31/marketingskills',
    license: 'MIT',
    learningObjectives: [
      'Avoid thin/duplicate pages when scaling category and comparison pages',
      'Design A/B tests with clear hypotheses and primary metrics',
      'Use structured data for rich search visibility'
    ],
    modules: [
      { id: 'mkt-adv-1-m1', title: 'Scalable SEO Architecture', order: 1 },
      { id: 'mkt-adv-1-m2', title: 'Experimentation & A/B Testing', order: 2 }
    ],
    lessons: [
      {
        id: 'mkt-adv-1-l1', moduleId: 'mkt-adv-1-m2', moduleTitle: 'Experimentation & A/B Testing', order: 1, type: 'article',
        title: 'Writing Testable Conversion Hypotheses',
        content: 'Format: "If we [change X], then [metric Y] will improve because [user reason Z]." Never stop an A/B test early on 20 visitors.'
      }
    ],
    exercises: [
      { id: 'mkt-adv-1-ex1', title: 'A/B Test Brief', instructions: 'Write a hypothesis, control vs variant description, sample size note, and guardrail metric.' }
    ],
    quizzes: [
      { q: 'What causes programmatic SEO pages to get deindexed?', options: ['Fast load speed', 'Thin, repetitive content with no unique value', 'Canonical tags', 'Valid JSON-LD'], ans: 1 }
    ],
    project: { title: 'Growth Experimentation Roadmap', description: 'Design 5 prioritized SEO & CRO experiments with hypotheses and expected impact.' },
    resourceLinks: [
      { title: 'Marketing Skills — Programmatic SEO & AB Testing', url: 'https://github.com/coreyhaines31/marketingskills' }
    ]
  },
  {
    id: 'mkt-adv-2',
    skillId: 'digital-marketing',
    skillName: 'Digital Marketing',
    categoryId: 'digital-marketing',
    title: 'Full-Funnel Campaign Planning & Attribution',
    description: 'Lead multi-channel product launches, allocate budgets, and report full-funnel marketing performance.',
    level: 'Advanced',
    order: 6,
    estimatedDuration: '5 hours',
    thumbnail: '🗺️',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'coreyhaines31/marketingskills',
    sourceUrl: 'https://github.com/coreyhaines31/marketingskills',
    license: 'MIT',
    learningObjectives: [
      'Coordinate launch messaging across SEO, social, email, and partnerships',
      'Build weekly KPI dashboards linking traffic to signups and retention',
      'Run post-launch retrospectives to compound winning channels'
    ],
    modules: [
      { id: 'mkt-adv-2-m1', title: 'Multi-Channel Launch Playbook', order: 1 },
      { id: 'mkt-adv-2-m2', title: 'Attribution & Reporting', order: 2 }
    ],
    lessons: [
      {
        id: 'mkt-adv-2-l1', moduleId: 'mkt-adv-2-m1', moduleTitle: 'Multi-Channel Launch Playbook', order: 1, type: 'article',
        title: 'Sequencing Pre-Launch, Launch, and Evergreen Growth',
        content: 'Tease the problem 2 weeks early, ship a focused launch day with proof, and turn launch assets into evergreen SEO & email flows.'
      }
    ],
    exercises: [
      { id: 'mkt-adv-2-ex1', title: 'Launch KPI Scorecard', instructions: 'Define 6 weekly metrics across acquisition, activation, and retention.' }
    ],
    quizzes: [
      { q: 'Which metric measures whether acquired users actually experience value?', options: ['Activation rate', 'Font weight', 'CSS bundle count', '404 hits'], ans: 0 }
    ],
    project: { title: '90-Day Marketing Strategy Deck', description: 'Build a complete 90-day multi-channel growth plan for a SaaS or education platform.' },
    resourceLinks: [
      { title: 'Marketing Skills (MIT)', url: 'https://github.com/coreyhaines31/marketingskills' }
    ]
  },

  // ══ 7. FREELANCING & ONLINE EARNING ════════════════════════════════
  {
    id: 'frl-beg-1',
    skillId: 'freelancing',
    skillName: 'Freelancing & Online Earning',
    categoryId: 'freelancing',
    title: 'Freelancing Fundamentals & Choosing Your Niche',
    description: 'Understand how freelance marketplaces and direct clients work, pick a marketable skill, and build proof of work.',
    level: 'Beginner',
    order: 1,
    estimatedDuration: '3.5 hours',
    thumbnail: '💼',
    status: 'draft',
    needsEditorialReview: true,
    sourceAttribution: 'lukasz-madon/awesome-remote-job; ashleymcnamara/learn_to_code',
    sourceUrl: 'https://github.com/lukasz-madon/awesome-remote-job',
    license: 'Curated external links + original lessons',
    learningObjectives: [
      'Position a focused service offer instead of "I do everything"',
      'Create 3 portfolio samples even before your first paid client',
      'Spot and avoid common freelance scams safely'
    ],
    modules: [
      { id: 'frl-beg-1-m1', title: 'Service Positioning & Proof', order: 1 },
      { id: 'frl-beg-1-m2', title: 'Safety & Remote Readiness', order: 2 }
    ],
    lessons: [
      {
        id: 'frl-beg-1-l1', moduleId: 'frl-beg-1-m1', moduleTitle: 'Service Positioning & Proof', order: 1, type: 'article',
        title: 'Specific Offers Win Clients Faster',
        content: 'Clients search for specific outcomes: "I build fast mobile-friendly landing pages for local clinics" converts far better than "I do web development and graphic design."'
      },
      {
        id: 'frl-beg-1-l2', moduleId: 'frl-beg-1-m2', moduleTitle: 'Safety & Remote Readiness', order: 2, type: 'article',
        title: 'Never Pay to Get Paid: Avoiding Scams',
        content: 'Never pay "security deposits" or move off-platform before verifying a client. Use milestone escrow on marketplaces or written contracts with 30–50% upfront deposits.'
      }
    ],
    exercises: [
      { id: 'frl-beg-1-ex1', title: '1-Sentence Niche Offer', instructions: 'Write your positioning statement: "I help [target client] achieve [specific outcome] using [skill]."' }
    ],
    quizzes: [
      { q: 'What is a major red flag in a freelance job offer?', options: ['Clear project scope', 'Asking the freelancer to pay an upfront fee to receive work', 'Asking for portfolio samples', 'Requesting a discovery call'], ans: 1 }
    ],
    project: { title: '3-Sample Starter Portfolio', description: 'Package 3 self-initiated or DoorSkill projects into clean 1-page client samples.' },
    resourceLinks: [
      { title: 'Awesome Remote Job Resources', url: 'https://github.com/lukasz-madon/awesome-remote-job' }
    ]
  },
  {
    id: 'frl-beg-2',
    skillId: 'freelancing',
    skillName: 'Freelancing & Online Earning',
    categoryId: 'freelancing',
    title: 'Fiverr & Upwork Profile Optimization',
    description: 'Set up high-converting Fiverr gigs and Upwork profiles with clear headlines, packages, FAQs, and portfolio thumbnails.',
    level: 'Beginner',
    order: 2,
    estimatedDuration: '3.5 hours',
    thumbnail: '🌟',
    status: 'draft',
    needsEditorialReview: true,
    sourceAttribution: 'lukasz-madon/awesome-remote-job',
    sourceUrl: 'https://github.com/lukasz-madon/awesome-remote-job',
    license: 'Original educational curriculum + external links',
    learningObjectives: [
      'Write client-focused profile bios and gig titles',
      'Structure Basic / Standard / Premium packages logically',
      'Design clean gig thumbnails that communicate value instantly'
    ],
    modules: [
      { id: 'frl-beg-2-m1', title: 'Profile & Gig Structure', order: 1 },
      { id: 'frl-beg-2-m2', title: 'Packages & FAQs', order: 2 }
    ],
    lessons: [
      {
        id: 'frl-beg-2-l1', moduleId: 'frl-beg-2-m1', moduleTitle: 'Profile & Gig Structure', order: 1, type: 'article',
        title: 'Lead With Client Outcomes, Not Your Resume',
        content: 'Your first two lines in Upwork or Fiverr search previews decide whether clients click. Lead with what you deliver, turnaround time, and proof.'
      }
    ],
    exercises: [
      { id: 'frl-beg-2-ex1', title: 'Draft 3 Tiered Packages', instructions: 'Define Basic, Standard, and Premium deliverables, revision limits, and delivery days for your skill.' }
    ],
    quizzes: [
      { q: 'Why include clear revision limits in freelance packages?', options: ['To confuse clients', 'To prevent endless scope creep and set fair expectations', 'To lower quality', 'To skip communication'], ans: 1 }
    ],
    project: { title: 'Complete Marketplace Profile Kit', description: 'Prepare a full Upwork bio, 1 Fiverr gig description, 3 packages, and 5 buyer FAQs.' },
    resourceLinks: [
      { title: 'Awesome Remote Job', url: 'https://github.com/lukasz-madon/awesome-remote-job' }
    ]
  },
  {
    id: 'frl-int-1',
    skillId: 'freelancing',
    skillName: 'Freelancing & Online Earning',
    categoryId: 'freelancing',
    title: 'Winning Proposals & Client Communication',
    description: 'Write personalized proposals that stand out from copy-paste bids, run discovery calls, and manage expectations.',
    level: 'Intermediate',
    order: 3,
    estimatedDuration: '4 hours',
    thumbnail: '✉️',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'lukasz-madon/awesome-remote-job',
    sourceUrl: 'https://github.com/lukasz-madon/awesome-remote-job',
    license: 'Original educational curriculum',
    learningObjectives: [
      'Write 150-word tailored proposals referencing the client’s exact goal',
      'Ask 2–3 smart clarifying questions in every bid',
      'Send proactive weekly progress updates'
    ],
    modules: [
      { id: 'frl-int-1-m1', title: 'High-Reply Proposal Framework', order: 1 },
      { id: 'frl-int-1-m2', title: 'Discovery Calls & Updates', order: 2 }
    ],
    lessons: [
      {
        id: 'frl-int-1-l1', moduleId: 'frl-int-1-m1', moduleTitle: 'High-Reply Proposal Framework', order: 1, type: 'article',
        title: 'The 4-Part Proposal That Beats Copy-Paste Templates',
        content: '1. Mirror the client’s goal in 1 sentence. 2. Share 1 relevant example/result. 3. Propose a clear 2–3 step plan. 4. Ask 1 smart question and suggest a quick call.'
      }
    ],
    exercises: [
      { id: 'frl-int-1-ex1', title: 'Rewrite a Generic Proposal', instructions: 'Turn a 300-word "Dear Sir/Madam" bid into a crisp 130-word tailored proposal.' }
    ],
    quizzes: [
      { q: 'Why do copy-paste proposals get ignored?', options: ['They are too short', 'They show you didn’t read the client’s specific problem', 'Clients hate questions', 'They include links'], ans: 1 }
    ],
    project: { title: '3-Scenario Proposal Playbook', description: 'Write tailored proposal templates for Web Dev, Design, and Marketing briefs.' },
    resourceLinks: [
      { title: 'Remote Work Communication Guide', url: 'https://github.com/lukasz-madon/awesome-remote-job' }
    ]
  },
  {
    id: 'frl-int-2',
    skillId: 'freelancing',
    skillName: 'Freelancing & Online Earning',
    categoryId: 'freelancing',
    title: 'Pricing Strategy, Contracts & Project Delivery',
    description: 'Price projects profitably (hourly vs fixed vs value), write simple scope agreements, and deliver on time.',
    level: 'Intermediate',
    order: 4,
    estimatedDuration: '4 hours',
    thumbnail: '💰',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'lukasz-madon/awesome-remote-job',
    sourceUrl: 'https://github.com/lukasz-madon/awesome-remote-job',
    license: 'Original educational curriculum',
    learningObjectives: [
      'Calculate your minimum sustainable hourly/project rate',
      'Define milestones, deliverables, and out-of-scope change requests',
      'Deliver clean handoffs that earn 5-star reviews and referrals'
    ],
    modules: [
      { id: 'frl-int-2-m1', title: 'Pricing & Scope Control', order: 1 },
      { id: 'frl-int-2-m2', title: 'Milestones & Handoff', order: 2 }
    ],
    lessons: [
      {
        id: 'frl-int-2-l1', moduleId: 'frl-int-2-m1', moduleTitle: 'Pricing & Scope Control', order: 1, type: 'article',
        title: 'Handling Scope Creep Politely',
        content: 'When a client asks for extra features mid-project, say: "Happy to add that! Since it’s outside our original 3-page scope, I can send a quick add-on quote for +$X and +2 days."'
      }
    ],
    exercises: [
      { id: 'frl-int-2-ex1', title: '1-Page Scope of Work', instructions: 'Draft a project scope with deliverables, 2 milestones, revision count, and timeline.' }
    ],
    quizzes: [
      { q: 'What is the best response to mid-project scope creep?', options: ['Work unpaid overtime silently', 'Acknowledge kindly and propose a paid add-on milestone', 'Delete the project', 'Ignore the message'], ans: 1 }
    ],
    project: { title: 'Freelance Proposal + Contract Kit', description: 'Create a reusable Scope of Work, milestone invoice schedule, and handoff email.' },
    resourceLinks: [
      { title: 'Awesome Remote Job', url: 'https://github.com/lukasz-madon/awesome-remote-job' }
    ]
  },
  {
    id: 'frl-adv-1',
    skillId: 'freelancing',
    skillName: 'Freelancing & Online Earning',
    categoryId: 'freelancing',
    title: 'Direct Client Outreach & Retainers',
    description: 'Transition from marketplace bidding to direct outbound outreach, monthly retainers, and repeat business.',
    level: 'Advanced',
    order: 5,
    estimatedDuration: '4.5 hours',
    thumbnail: '🤝',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'lukasz-madon/awesome-remote-job',
    sourceUrl: 'https://github.com/lukasz-madon/awesome-remote-job',
    license: 'Original educational curriculum',
    learningObjectives: [
      'Offer monthly maintenance/optimization retainers after project launch',
      'Send value-first cold outreach with a 2-minute Loom/audit',
      'Build referral loops with satisfied past clients'
    ],
    modules: [
      { id: 'frl-adv-1-m1', title: 'Monthly Retainer Offers', order: 1 },
      { id: 'frl-adv-1-m2', title: 'Value-First Direct Outreach', order: 2 }
    ],
    lessons: [
      {
        id: 'frl-adv-1-l1', moduleId: 'frl-adv-1-m1', moduleTitle: 'Monthly Retainer Offers', order: 1, type: 'article',
        title: 'Turning One-Off Projects into Recurring Income',
        content: 'After delivering a website, design kit, or ad campaign, propose a monthly care/optimization retainer covering updates, reporting, and priority hours.'
      }
    ],
    exercises: [
      { id: 'frl-adv-1-ex1', title: 'Design a Monthly Retainer Tier', instructions: 'List 4 ongoing monthly deliverables and SLA response times for a retainer client.' }
    ],
    quizzes: [
      { q: 'Why are retainers valuable for freelancers?', options: ['They eliminate client communication', 'They create predictable recurring monthly revenue', 'They require zero deliverables', 'They replace portfolios'], ans: 1 }
    ],
    project: { title: 'Direct Outreach & Retainer System', description: 'Build a 10-prospect outreach tracker, 2 value-first email scripts, and a retainer pitch.' },
    resourceLinks: [
      { title: 'Remote Work & Job Boards', url: 'https://github.com/lukasz-madon/awesome-remote-job' }
    ]
  },
  {
    id: 'frl-adv-2',
    skillId: 'freelancing',
    skillName: 'Freelancing & Online Earning',
    categoryId: 'freelancing',
    title: 'Scaling to a Solo Studio or Remote Team',
    description: 'Productize services, document SOPs, manage remote collaborators, and balance finances as a studio founder.',
    level: 'Advanced',
    order: 6,
    estimatedDuration: '4.5 hours',
    thumbnail: '🏢',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'lukasz-madon/awesome-remote-job',
    sourceUrl: 'https://github.com/lukasz-madon/awesome-remote-job',
    license: 'Original educational curriculum',
    learningObjectives: [
      'Package fixed-scope productized services',
      'Write repeatable delivery SOPs and QA checklists',
      'Manage async remote teams across time zones'
    ],
    modules: [
      { id: 'frl-adv-2-m1', title: 'Productized Services & SOPs', order: 1 },
      { id: 'frl-adv-2-m2', title: 'Async Remote Operations', order: 2 }
    ],
    lessons: [
      {
        id: 'frl-adv-2-l1', moduleId: 'frl-adv-2-m1', moduleTitle: 'Productized Services & SOPs', order: 1, type: 'article',
        title: 'Fixed Scope, Fixed Price, Repeatable Quality',
        content: 'Productized services (e.g., "48-Hour Speed & SEO Audit") standardize intake, checklists, and delivery so you don’t reinvent the process for every client.'
      }
    ],
    exercises: [
      { id: 'frl-adv-2-ex1', title: 'Write a 6-Step Delivery SOP', instructions: 'Document your repeatable intake-to-delivery checklist for a productized service.' }
    ],
    quizzes: [
      { q: 'What defines a productized service?', options: ['Unclear pricing', 'Fixed scope, fixed price, and standardized delivery', 'Custom hardware', 'Zero documentation'], ans: 1 }
    ],
    project: { title: 'Productized Service Launch Page', description: 'Spec a fixed-price service offer with intake form, SOP checklist, and delivery timeline.' },
    resourceLinks: [
      { title: 'Awesome Remote Job', url: 'https://github.com/lukasz-madon/awesome-remote-job' }
    ]
  },

  // ══ 9. BUSINESS & ENTREPRENEURSHIP ═════════════════════════════════
  {
    id: 'biz-beg-1',
    skillId: 'business-entrepreneurship',
    skillName: 'Business & Entrepreneurship',
    categoryId: 'business-entrepreneurship',
    title: 'Business Fundamentals & Lean Planning',
    description: 'Validate business ideas, define value propositions, map revenue models, and write a clear 1-page business plan.',
    level: 'Beginner',
    order: 1,
    estimatedDuration: '4 hours',
    thumbnail: '🚀',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'KrishMunot/awesome-startup',
    sourceUrl: 'https://github.com/KrishMunot/awesome-startup',
    license: 'MIT',
    learningObjectives: [
      'Identify real customer pain points worth solving',
      'Complete a 1-page Lean Canvas (problem, solution, channels, costs, revenue)',
      'Test demand before spending months building'
    ],
    modules: [
      { id: 'biz-beg-1-m1', title: 'Problem Validation & Value Prop', order: 1 },
      { id: 'biz-beg-1-m2', title: '1-Page Lean Business Plan', order: 2 }
    ],
    lessons: [
      {
        id: 'biz-beg-1-l1', moduleId: 'biz-beg-1-m1', moduleTitle: 'Problem Validation & Value Prop', order: 1, type: 'article',
        title: 'Fall in Love With the Problem, Not Your First Idea',
        content: 'Startups fail most often by building something nobody wants. Talk to 10 potential customers first and verify they already spend time or money trying to solve the problem.'
      }
    ],
    exercises: [
      { id: 'biz-beg-1-ex1', title: '1-Page Lean Canvas', instructions: 'Fill out Customer Segment, Problem, Unique Value Proposition, Channels, and Revenue Model for an idea.' }
    ],
    quizzes: [
      { q: 'What is the #1 cause of early startup failure?', options: ['Lack of office snacks', 'Building a product with no validated customer demand', 'Using simple fonts', 'Talking to customers early'], ans: 1 }
    ],
    project: { title: 'Validated Business Concept Brief', description: 'Document a business idea, 5 customer discovery insights, and a 1-page Lean Canvas.' },
    resourceLinks: [
      { title: 'Awesome Startup Resources (MIT)', url: 'https://github.com/KrishMunot/awesome-startup' }
    ]
  },
  {
    id: 'biz-beg-2',
    skillId: 'business-entrepreneurship',
    skillName: 'Business & Entrepreneurship',
    categoryId: 'business-entrepreneurship',
    title: 'Market Research, Budgeting & Basic Finance',
    description: 'Size your target market, analyze competitors, track cash flow, and set break-even budgets.',
    level: 'Beginner',
    order: 2,
    estimatedDuration: '4 hours',
    thumbnail: '💵',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'KrishMunot/awesome-startup',
    sourceUrl: 'https://github.com/KrishMunot/awesome-startup',
    license: 'MIT',
    learningObjectives: [
      'Separate fixed costs from variable costs and compute break-even units',
      'Compare 3 competitors on pricing, strengths, and underserved gaps',
      'Manage monthly cash runway conservatively'
    ],
    modules: [
      { id: 'biz-beg-2-m1', title: 'Competitor & Market Research', order: 1 },
      { id: 'biz-beg-2-m2', title: 'Budgeting & Break-Even Math', order: 2 }
    ],
    lessons: [
      {
        id: 'biz-beg-2-l1', moduleId: 'biz-beg-2-m2', moduleTitle: 'Budgeting & Break-Even Math', order: 1, type: 'article',
        title: 'Cash Flow and Break-Even Basics',
        content: 'Break-even units = Fixed Costs / (Price per Unit - Variable Cost per Unit). Profit on paper means nothing if you run out of cash before invoices are paid.'
      }
    ],
    exercises: [
      { id: 'biz-beg-2-ex1', title: 'Break-Even Calculation', instructions: 'Compute break-even sales volume for a product with $600 fixed cost, $35 price, and $15 variable cost.' }
    ],
    quizzes: [
      { q: 'If fixed costs are $600, price is $35, and variable cost is $15, how many units break even?', options: ['10', '20', '30', '60'], ans: 2 }
    ],
    project: { title: '6-Month Startup Budget & Competitor Matrix', description: 'Build a simple monthly cash budget and 3-competitor feature/price table.' },
    resourceLinks: [
      { title: 'Awesome Startup (MIT)', url: 'https://github.com/KrishMunot/awesome-startup' }
    ]
  },
  {
    id: 'biz-int-1',
    skillId: 'business-entrepreneurship',
    skillName: 'Business & Entrepreneurship',
    categoryId: 'business-entrepreneurship',
    title: 'Customer Acquisition, Sales & Branding',
    description: 'Build repeatable lead generation, conduct consultative sales calls, and craft memorable brand positioning.',
    level: 'Intermediate',
    order: 3,
    estimatedDuration: '4.5 hours',
    thumbnail: '🤝',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'KrishMunot/awesome-startup',
    sourceUrl: 'https://github.com/KrishMunot/awesome-startup',
    license: 'MIT',
    learningObjectives: [
      'Run consultative sales conversations focused on customer needs',
      'Handle price and timing objections respectfully',
      'Build a simple CRM pipeline from lead to closed customer'
    ],
    modules: [
      { id: 'biz-int-1-m1', title: 'Consultative Sales', order: 1 },
      { id: 'biz-int-1-m2', title: 'Brand Trust & Follow-Up', order: 2 }
    ],
    lessons: [
      {
        id: 'biz-int-1-l1', moduleId: 'biz-int-1-m1', moduleTitle: 'Consultative Sales', order: 1, type: 'article',
        title: 'Listen 70%, Pitch 30%',
        content: 'Great salespeople diagnose before prescribing. Ask about goals, current bottlenecks, budget, and timeline before presenting your offer.'
      }
    ],
    exercises: [
      { id: 'biz-int-1-ex1', title: 'Sales Discovery Script', instructions: 'Write 6 discovery questions and calm responses for 2 common objections.' }
    ],
    quizzes: [
      { q: 'What should happen before pitching your product on a sales call?', options: ['Diagnose the buyer’s problem and goals', 'Send an invoice immediately', 'Interrupt the buyer', 'Hide pricing forever'], ans: 0 }
    ],
    project: { title: 'Sales Playbook & CRM Stages', description: 'Define 5 pipeline stages, discovery script, and follow-up cadence.' },
    resourceLinks: [
      { title: 'Awesome Startup — Sales & Growth', url: 'https://github.com/KrishMunot/awesome-startup' }
    ]
  },
  {
    id: 'biz-int-2',
    skillId: 'business-entrepreneurship',
    skillName: 'Business & Entrepreneurship',
    categoryId: 'business-entrepreneurship',
    title: 'Customer Success, Retention & Operations',
    description: 'Onboard customers smoothly, measure NPS/retention, reduce churn, and standardize daily operations.',
    level: 'Intermediate',
    order: 4,
    estimatedDuration: '4 hours',
    thumbnail: '🔄',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'KrishMunot/awesome-startup',
    sourceUrl: 'https://github.com/KrishMunot/awesome-startup',
    license: 'MIT',
    learningObjectives: [
      'Design a frictionless first-week customer onboarding experience',
      'Track retention and churn reasons systematically',
      'Turn happy customers into testimonials and referrals'
    ],
    modules: [
      { id: 'biz-int-2-m1', title: 'Customer Onboarding & Retention', order: 1 },
      { id: 'biz-int-2-m2', title: 'Operational Checklists', order: 2 }
    ],
    lessons: [
      {
        id: 'biz-int-2-l1', moduleId: 'biz-int-2-m1', moduleTitle: 'Customer Onboarding & Retention', order: 1, type: 'article',
        title: 'Time-to-First-Value Drives Retention',
        content: 'Acquiring a new customer costs far more than keeping one. Help new customers reach their first meaningful win within 24–48 hours.'
      }
    ],
    exercises: [
      { id: 'biz-int-2-ex1', title: 'Onboarding Checklist', instructions: 'Create a 5-step Day-1 to Day-7 customer onboarding checklist.' }
    ],
    quizzes: [
      { q: 'Why focus on Time-to-First-Value?', options: ['Customers who succeed early are far less likely to churn', 'It slows support', 'It removes feedback', 'It increases refunds'], ans: 0 }
    ],
    project: { title: 'Customer Retention & Feedback Loop', description: 'Design an onboarding flow, 30-day check-in email, and churn-exit survey.' },
    resourceLinks: [
      { title: 'Awesome Startup (MIT)', url: 'https://github.com/KrishMunot/awesome-startup' }
    ]
  },
  {
    id: 'biz-adv-1',
    skillId: 'business-entrepreneurship',
    skillName: 'Business & Entrepreneurship',
    categoryId: 'business-entrepreneurship',
    title: 'Scaling Growth, Unit Economics & Partnerships',
    description: 'Master LTV:CAC unit economics, strategic partnerships, pricing tiers, and sustainable business expansion.',
    level: 'Advanced',
    order: 5,
    estimatedDuration: '5 hours',
    thumbnail: '📈',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'KrishMunot/awesome-startup',
    sourceUrl: 'https://github.com/KrishMunot/awesome-startup',
    license: 'MIT',
    learningObjectives: [
      'Compute Customer Lifetime Value (LTV) and Payback Period',
      'Structure win-win distribution partnerships',
      'Identify bottlenecks before scaling ad spend or hiring'
    ],
    modules: [
      { id: 'biz-adv-1-m1', title: 'Unit Economics (LTV & CAC)', order: 1 },
      { id: 'biz-adv-1-m2', title: 'Partnerships & Expansion', order: 2 }
    ],
    lessons: [
      {
        id: 'biz-adv-1-l1', moduleId: 'biz-adv-1-m1', moduleTitle: 'Unit Economics (LTV & CAC)', order: 1, type: 'article',
        title: 'Healthy LTV:CAC Ratios Before Scaling',
        content: 'Aim for LTV at least 3× CAC with a short payback period. Scaling unprofitable unit economics only accelerates losses.'
      }
    ],
    exercises: [
      { id: 'biz-adv-1-ex1', title: 'Unit Economics Worksheet', instructions: 'Calculate LTV, CAC, and payback months from sample ARPU, gross margin, and churn.' }
    ],
    quizzes: [
      { q: 'What is a common healthy benchmark for LTV:CAC?', options: ['0.5:1', '1:1', '3:1 or higher', '1:10'], ans: 2 }
    ],
    project: { title: 'Growth & Partnership Plan', description: 'Model unit economics and draft 3 partnership proposals for complementary brands.' },
    resourceLinks: [
      { title: 'Awesome Startup (MIT)', url: 'https://github.com/KrishMunot/awesome-startup' }
    ]
  },
  {
    id: 'biz-adv-2',
    skillId: 'business-entrepreneurship',
    skillName: 'Business & Entrepreneurship',
    categoryId: 'business-entrepreneurship',
    title: 'Leadership, Pitching & Strategic Execution',
    description: 'Build 10-slide investor/partner pitch decks, set quarterly OKRs, and lead small teams effectively.',
    level: 'Advanced',
    order: 6,
    estimatedDuration: '4.5 hours',
    thumbnail: '🎯',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'KrishMunot/awesome-startup; practical-tutorials/project-based-learning',
    sourceUrl: 'https://github.com/KrishMunot/awesome-startup',
    license: 'MIT',
    learningObjectives: [
      'Structure a crisp 10-slide pitch deck backed by traction data',
      'Set measurable quarterly Objectives & Key Results (OKRs)',
      'Run focused weekly team reviews with clear ownership'
    ],
    modules: [
      { id: 'biz-adv-2-m1', title: 'Pitching & Storytelling', order: 1 },
      { id: 'biz-adv-2-m2', title: 'OKRs & Execution Cadence', order: 2 }
    ],
    lessons: [
      {
        id: 'biz-adv-2-l1', moduleId: 'biz-adv-2-m2', moduleTitle: 'OKRs & Execution Cadence', order: 1, type: 'article',
        title: 'Outcome-Driven OKRs Over Busywork',
        content: 'An Objective is where you want to go; Key Results are 2–4 measurable numbers proving you got there.'
      }
    ],
    exercises: [
      { id: 'biz-adv-2-ex1', title: 'Quarterly OKR Set', instructions: 'Write 2 Objectives and 3 measurable Key Results each for a growing business.' }
    ],
    quizzes: [
      { q: 'What makes a Key Result valid in OKRs?', options: ['It is vague', 'It is specific and measurable', 'It has no deadline', 'It ignores outcomes'], ans: 1 }
    ],
    project: { title: '10-Slide Startup Pitch Outline', description: 'Draft all 10 slides (Problem, Solution, Market, Product, Traction, Model, Team, Ask).' },
    resourceLinks: [
      { title: 'Awesome Startup — Pitch Decks & OKRs', url: 'https://github.com/KrishMunot/awesome-startup' }
    ]
  },

  // ══ 10. ENGLISH & COMMUNICATION ════════════════════════════════════
  {
    id: 'eng-beg-1',
    skillId: 'english-communication',
    skillName: 'English & Communication',
    categoryId: 'english-communication',
    title: 'Core English Grammar & Everyday Vocabulary',
    description: 'Build a rock-solid foundation in high-frequency English vocabulary, sentence structure, and essential verb tenses.',
    level: 'Beginner',
    order: 1,
    estimatedDuration: '4.5 hours',
    thumbnail: '📖',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'first20hours/google-10000-english',
    sourceUrl: 'https://github.com/first20hours/google-10000-english',
    license: 'MIT',
    learningObjectives: [
      'Master the top high-frequency English words used in daily conversation',
      'Form clear present, past, and future sentences accurately',
      'Avoid common subject-verb agreement and preposition mistakes'
    ],
    modules: [
      { id: 'eng-beg-1-m1', title: 'High-Frequency Vocabulary', order: 1 },
      { id: 'eng-beg-1-m2', title: 'Essential Tenses & Sentence Structure', order: 2 }
    ],
    lessons: [
      {
        id: 'eng-beg-1-l1', moduleId: 'eng-beg-1-m1', moduleTitle: 'High-Frequency Vocabulary', order: 1, type: 'article',
        title: 'Why the Most Common 1,000 Words Unlock 80% of Daily English',
        content: 'Learning words in context (short phrases like "make a decision", "take a break") is far faster than memorizing isolated dictionary lists.'
      },
      {
        id: 'eng-beg-1-l2', moduleId: 'eng-beg-1-m2', moduleTitle: 'Essential Tenses & Sentence Structure', order: 2, type: 'article',
        title: 'Simple Present, Past, and Future in Action',
        content: 'Simple Present: "I practice English every morning."\nSimple Past: "I completed two lessons yesterday."\nSimple Future: "I will join the live class tomorrow."'
      }
    ],
    exercises: [
      { id: 'eng-beg-1-ex1', title: '6-Sentence Daily Routine', instructions: 'Write 6 sentences about your yesterday, today, and tomorrow using correct tenses.' }
    ],
    quizzes: [
      { q: 'Which sentence uses the simple past tense correctly?', options: ['She go to class yesterday.', 'She went to class yesterday.', 'She going to class yesterday.', 'She will went yesterday.'], ans: 1 }
    ],
    project: { title: 'Personal Phrasebook (30 Expressions)', description: 'Compile 30 everyday phrases with your own example sentences for study, travel, and work.' },
    resourceLinks: [
      { title: 'Google 10,000 English Word Corpus (MIT)', url: 'https://github.com/first20hours/google-10000-english' }
    ]
  },
  {
    id: 'eng-beg-2',
    skillId: 'english-communication',
    skillName: 'English & Communication',
    categoryId: 'english-communication',
    title: 'Speaking, Listening & Clear Pronunciation',
    description: 'Improve spoken clarity, word stress, active listening, and everyday conversational confidence.',
    level: 'Beginner',
    order: 2,
    estimatedDuration: '4 hours',
    thumbnail: '🗣️',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'matteofigus/awesome-speaking; first20hours/google-10000-english',
    sourceUrl: 'https://github.com/matteofigus/awesome-speaking',
    license: 'MIT',
    learningObjectives: [
      'Use word stress and sentence rhythm for natural clarity',
      'Practice shadowing short audio clips for 10 minutes daily',
      'Introduce yourself confidently in 30 seconds'
    ],
    modules: [
      { id: 'eng-beg-2-m1', title: 'Pronunciation & Shadowing', order: 1 },
      { id: 'eng-beg-2-m2', title: 'Everyday Conversations', order: 2 }
    ],
    lessons: [
      {
        id: 'eng-beg-2-l1', moduleId: 'eng-beg-2-m1', moduleTitle: 'Pronunciation & Shadowing', order: 1, type: 'article',
        title: 'The 10-Minute Shadowing Method',
        content: 'Play a 30-second clear English clip, pause after each sentence, and repeat aloud matching rhythm and intonation — not speed. Clarity beats rushing.'
      }
    ],
    exercises: [
      { id: 'eng-beg-2-ex1', title: '30-Second Self-Introduction', instructions: 'Write and practice aloud a 4-sentence intro covering your name, background, current skill, and goal.' }
    ],
    quizzes: [
      { q: 'What matters most when speaking English professionally?', options: ['Speaking as fast as possible', 'Clear pacing, stress, and understandable pronunciation', 'Using rare slang', 'Avoiding pauses'], ans: 1 }
    ],
    project: { title: '2-Minute Spoken Intro Script', description: 'Record or rehearse a 2-minute spoken introduction and self-review clarity and pacing.' },
    resourceLinks: [
      { title: 'Awesome Speaking Resources (MIT)', url: 'https://github.com/matteofigus/awesome-speaking' }
    ]
  },
  {
    id: 'eng-int-1',
    skillId: 'english-communication',
    skillName: 'English & Communication',
    categoryId: 'english-communication',
    title: 'Professional Writing, Emails & Workplace English',
    description: 'Write clear, polite, action-oriented business emails, messages, summaries, and documentation.',
    level: 'Intermediate',
    order: 3,
    estimatedDuration: '4 hours',
    thumbnail: '✉️',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'first20hours/google-10000-english; matteofigus/awesome-speaking',
    sourceUrl: 'https://github.com/first20hours/google-10000-english',
    license: 'MIT',
    learningObjectives: [
      'Write clear subject lines and scannable 3-paragraph emails',
      'Choose polite, direct phrasing without sounding robotic',
      'Proofread tone, grammar, and calls to action'
    ],
    modules: [
      { id: 'eng-int-1-m1', title: 'Email Structure & Tone', order: 1 },
      { id: 'eng-int-1-m2', title: 'Status Updates & Requests', order: 2 }
    ],
    lessons: [
      {
        id: 'eng-int-1-l1', moduleId: 'eng-int-1-m1', moduleTitle: 'Email Structure & Tone', order: 1, type: 'article',
        title: 'BLUF: Bottom Line Up Front',
        content: 'Start professional emails with the purpose in sentence 1 ("I’m writing to confirm Friday’s 2 PM review"), add 2–3 bullet points of context, and close with a clear next step.'
      }
    ],
    exercises: [
      { id: 'eng-int-1-ex1', title: 'Rewrite a Wordy Email', instructions: 'Trim a 200-word rambling message into a polite 80-word email with a clear subject line and CTA.' }
    ],
    quizzes: [
      { q: 'What does BLUF stand for in professional writing?', options: ['Build Longer Unclear Files', 'Bottom Line Up Front', 'Basic Language Under Formatting', 'Brief Links Under Footer'], ans: 1 }
    ],
    project: { title: 'Workplace Email Templates', description: 'Write 4 templates: meeting request, project update, polite follow-up, and thank-you note.' },
    resourceLinks: [
      { title: 'Google 10,000 English (MIT)', url: 'https://github.com/first20hours/google-10000-english' }
    ]
  },
  {
    id: 'eng-int-2',
    skillId: 'english-communication',
    skillName: 'English & Communication',
    categoryId: 'english-communication',
    title: 'Presentations & Public Speaking Confidence',
    description: 'Structure compelling talks, design clean slide cues, manage stage nerves, and handle Q&A smoothly.',
    level: 'Intermediate',
    order: 4,
    estimatedDuration: '4.5 hours',
    thumbnail: '🎤',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'matteofigus/awesome-speaking',
    sourceUrl: 'https://github.com/matteofigus/awesome-speaking',
    license: 'MIT',
    learningObjectives: [
      'Open talks with a story, question, or surprising fact',
      'Keep slides visual (one idea per slide) rather than walls of text',
      'Pause purposefully and answer Q&A concisely'
    ],
    modules: [
      { id: 'eng-int-2-m1', title: 'Structuring a Memorable Talk', order: 1 },
      { id: 'eng-int-2-m2', title: 'Delivery, Voice & Q&A', order: 2 }
    ],
    lessons: [
      {
        id: 'eng-int-2-l1', moduleId: 'eng-int-2-m1', moduleTitle: 'Structuring a Memorable Talk', order: 1, type: 'article',
        title: 'The Rule of Three in Presentations',
        content: 'Audiences remember 3 clear takeaways far better than 12 bullet points. Frame your talk as: Problem → 3 Key Ideas → Clear Action.'
      }
    ],
    exercises: [
      { id: 'eng-int-2-ex1', title: '5-Slide Talk Outline', instructions: 'Outline a 3-minute talk on any skill using 1 core message per slide.' }
    ],
    quizzes: [
      { q: 'How much text belongs on a presentation slide?', options: ['Full paragraphs to read aloud', 'Short visual cues supporting what you say', 'Tiny 8px tables', 'All speaker notes'], ans: 1 }
    ],
    project: { title: '5-Minute Demo Presentation', description: 'Prepare a 6-slide outline, speaker notes, and 3 anticipated Q&A answers.' },
    resourceLinks: [
      { title: 'Awesome Speaking (MIT)', url: 'https://github.com/matteofigus/awesome-speaking' }
    ]
  },
  {
    id: 'eng-adv-1',
    skillId: 'english-communication',
    skillName: 'English & Communication',
    categoryId: 'english-communication',
    title: 'Job Interviews & Behavioral Storytelling (STAR)',
    description: 'Answer tough behavioral and technical interview questions with clarity using the STAR method.',
    level: 'Advanced',
    order: 5,
    estimatedDuration: '4.5 hours',
    thumbnail: '🎯',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'matteofigus/awesome-speaking',
    sourceUrl: 'https://github.com/matteofigus/awesome-speaking',
    license: 'MIT',
    learningObjectives: [
      'Structure concise 90-second answers using Situation, Task, Action, Result',
      'Explain projects and trade-offs confidently in English',
      'Ask thoughtful questions at the end of an interview'
    ],
    modules: [
      { id: 'eng-adv-1-m1', title: 'The STAR Framework', order: 1 },
      { id: 'eng-adv-1-m2', title: 'Mock Interview Practice', order: 2 }
    ],
    lessons: [
      {
        id: 'eng-adv-1-l1', moduleId: 'eng-adv-1-m1', moduleTitle: 'The STAR Framework', order: 1, type: 'article',
        title: 'Quantifying Your Result in Every STAR Story',
        content: 'Spend 20% on Situation/Task, 60% on your specific Actions ("I did X"), and 20% on measurable Results ("which reduced load time by 40%").'
      }
    ],
    exercises: [
      { id: 'eng-adv-1-ex1', title: 'Write 2 STAR Stories', instructions: 'Draft 2 150-word STAR stories: one about solving a tough bug/problem and one about teamwork.' }
    ],
    quizzes: [
      { q: 'In the STAR interview method, what does "R" stand for?', options: ['Resume', 'Result', 'Random', 'Repeat'], ans: 1 }
    ],
    project: { title: 'Interview Story Bank (5 Stories)', description: 'Prepare 5 polished STAR answers plus 5 smart questions to ask interviewers.' },
    resourceLinks: [
      { title: 'Awesome Speaking (MIT)', url: 'https://github.com/matteofigus/awesome-speaking' }
    ]
  },
  {
    id: 'eng-adv-2',
    skillId: 'english-communication',
    skillName: 'English & Communication',
    categoryId: 'english-communication',
    title: 'Client Communication, Negotiation & Executive Clarity',
    description: 'Lead international client calls, negotiate scope and rates calmly, and write persuasive executive summaries.',
    level: 'Advanced',
    order: 6,
    estimatedDuration: '4.5 hours',
    thumbnail: '🌐',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'matteofigus/awesome-speaking',
    sourceUrl: 'https://github.com/matteofigus/awesome-speaking',
    license: 'MIT',
    learningObjectives: [
      'Run structured 20-minute client discovery and review calls',
      'Negotiate timelines, scope, and fees collaboratively',
      'Summarize decisions in writing after every call'
    ],
    modules: [
      { id: 'eng-adv-2-m1', title: 'Client Call Leadership', order: 1 },
      { id: 'eng-adv-2-m2', title: 'Calm Negotiation & Summaries', order: 2 }
    ],
    lessons: [
      {
        id: 'eng-adv-2-l1', moduleId: 'eng-adv-2-m2', moduleTitle: 'Calm Negotiation & Summaries', order: 1, type: 'article',
        title: 'Always Recap Decisions in Writing',
        content: 'End every client call with a 4-bullet recap email: Decisions Agreed, Next Deliverables, Owner, and Target Date. It prevents misunderstandings.'
      }
    ],
    exercises: [
      { id: 'eng-adv-2-ex1', title: 'Post-Call Recap Email', instructions: 'Write a crisp 100-word recap email summarizing scope, timeline, and client action items.' }
    ],
    quizzes: [
      { q: 'What should follow every important client call?', options: ['Silence until next month', 'A brief written recap of decisions, owners, and dates', 'Deleting notes', 'Unannounced scope changes'], ans: 1 }
    ],
    project: { title: 'Client Communication Playbook', description: 'Assemble scripts for discovery calls, rate negotiation, delay notice, and post-call recaps.' },
    resourceLinks: [
      { title: 'Awesome Speaking (MIT)', url: 'https://github.com/matteofigus/awesome-speaking' }
    ]
  }
];
