// ════════════════════════════════════════════════════════════════════
// DOORSKILL — 80 INDIVIDUAL SKILLS DATA
// 10 Categories × 8 Skills = 80 Individual Skills
// Each skill has Beginner / Intermediate / Advanced courses
// All courses default to status: 'draft' until reviewed and published by Admin.
// ════════════════════════════════════════════════════════════════════

export const SKILL_CATEGORIES = [
  { id: 'ai-engineering', name: 'AI & AI Engineering', icon: '🤖', color: '#EFF6FF', iconColor: '#3B82F6',
    description: 'Artificial intelligence, generative AI, ChatGPT, Gemini, prompt engineering, AI automation, AI agents, and AI business applications.' },
  { id: 'web-development', name: 'Web Development', icon: '🌐', color: '#EEF2FF', iconColor: '#6366F1',
    description: 'HTML, CSS, JavaScript, responsive design, Git, GitHub, React, frontend development, backend APIs, databases, and deployment.' },
  { id: 'python-programming', name: 'Python Programming', icon: '🐍', color: '#F0FDF4', iconColor: '#10B981',
    description: 'Python fundamentals, variables, conditions, loops, functions, data structures, OOP, automation, APIs, file handling, and practical projects.' },
  { id: 'graphic-design', name: 'Graphic Design', icon: '🎨', color: '#FDF4FF', iconColor: '#8B5CF6',
    description: 'Design fundamentals, typography, color theory, layouts, Canva, Photoshop, GIMP, Illustrator, Inkscape, branding, logo design, and social media graphics.' },
  { id: 'ui-ux-design', name: 'UI/UX Design', icon: '📐', color: '#FFF0F5', iconColor: '#F43F5E',
    description: 'UX fundamentals, user research, wireframing, Figma, interactive prototypes, design systems, usability testing, and portfolio projects.' },
  { id: 'digital-marketing', name: 'Digital Marketing', icon: '📣', color: '#FFFBEB', iconColor: '#F59E0B',
    description: 'Marketing fundamentals, SEO, keyword research, content marketing, social media marketing, Google Ads, analytics, email marketing, and campaign planning.' },
  { id: 'freelancing', name: 'Freelancing & Online Earning', icon: '💼', color: '#ECFEFF', iconColor: '#06B6D4',
    description: 'Freelancing fundamentals, Fiverr, Upwork, profile creation, portfolio, proposals, client communication, pricing, project management, and remote work.' },
  { id: 'video-editing', name: 'Video Editing', icon: '🎬', color: '#FFF7ED', iconColor: '#F97316',
    description: 'Video editing fundamentals, visual storytelling, cuts, transitions, audio, subtitles, CapCut, Premiere Pro, OpenShot, color correction, and short-form content.' },
  { id: 'business-entrepreneurship', name: 'Business & Entrepreneurship', icon: '🚀', color: '#FEF2F2', iconColor: '#EF4444',
    description: 'Business fundamentals, business planning, market research, customer acquisition, sales, branding, budgeting, customer management, and business growth.' },
  { id: 'english-communication', name: 'English & Communication', icon: '🗣️', color: '#F0FDFA', iconColor: '#14B8A6',
    description: 'English grammar, vocabulary, speaking, listening, pronunciation, professional writing, presentations, job interviews, and client communication.' }
];

// Skill ID → icon map for the 80 individual skills
export const SKILL_ICONS = {
  'ai-fundamentals': '🤖', 'generative-ai': '✨', 'chatgpt-gemini': '💬', 'prompt-engineering': '✍️',
  'ai-automation': '⚡', 'ai-agents': '🧠', 'ai-apis-tools': '🔌', 'ai-business-applications': '📊',
  'html-css': '🌐', 'javascript': '📜', 'responsive-design': '📱', 'git-github': '🔀',
  'react': '⚛️', 'frontend-development': '🎨', 'backend-apis': '🔧', 'databases-deployment': '🗄️',
  'python-fundamentals': '🐍', 'variables-conditions': '🔢', 'loops-functions': '🔄', 'data-structures': '📦',
  'oop-python': '🧩', 'python-automation': '🤖', 'apis-file-handling': '📂', 'practical-python-projects': '🚀',
  'design-fundamentals': '🎨', 'typography-color': '🎨', 'layouts-grids': '📐', 'canva': '📱',
  'photoshop-gimp': '🖼️', 'illustrator-inkscape': '✒️', 'branding-logos': '🏷️', 'social-media-graphics': '📸',
  'ux-fundamentals': '📐', 'user-research': '🔍', 'wireframing': '📝', 'figma': '🎛️',
  'interactive-prototypes': '🧪', 'design-systems': '🏛️', 'usability-testing': '🧪', 'ui-ux-portfolio-projects': '💼',
  'marketing-fundamentals': '📣', 'seo-keyword-research': '🔍', 'content-marketing': '✍️', 'social-media-marketing': '📱',
  'google-ads': '📊', 'web-analytics': '📈', 'email-marketing': '📧', 'campaign-planning': '🗺️',
  'freelancing-fundamentals': '💼', 'fiverr-upwork': '🌟', 'profile-portfolio': '📁', 'winning-proposals': '✉️',
  'client-communication-freelance': '🤝', 'pricing-strategy': '💰', 'project-management': '📋', 'remote-work': '🏠',
  'video-editing-fundamentals': '🎬', 'visual-storytelling': '📖', 'cuts-transitions': '✂️', 'audio-subtitles': '🎙️',
  'capcut': '📲', 'premiere-openshot': '🎞️', 'color-correction': '🌈', 'short-form-content': '📱',
  'business-fundamentals': '🚀', 'business-planning': '📋', 'market-research': '🔍', 'customer-acquisition': '📈',
  'sales-branding': '🤝', 'budgeting-finance': '💵', 'customer-management': '👥', 'business-growth': '📈',
  'english-grammar': '📖', 'vocabulary-building': '🔤', 'speaking-listening': '🗣️', 'pronunciation': '🔊',
  'professional-writing': '✉️', 'presentations': '🎤', 'job-interviews': '🎯', 'client-communication': '🌐'
};

// Category ID → color map
const CATEGORY_COLORS = {
  'ai-engineering': '#EFF6FF', 'web-development': '#EEF2FF', 'python-programming': '#F0FDF4',
  'graphic-design': '#FDF4FF', 'ui-ux-design': '#FFF0F5', 'digital-marketing': '#FFFBEB',
  'freelancing': '#ECFEFF', 'video-editing': '#FFF7ED', 'business-entrepreneurship': '#FEF2F2',
  'english-communication': '#F0FDFA'
};

/* ════════════════════════════════════════════════════════════════════
   80 INDIVIDUAL SKILLS DEFINITION
   Each: id, name, categoryId, description, icon
   ════════════════════════════════════════════════════════════════════ */

export const SKILL_LIST = [
  // ══ CATEGORY 1: AI & AI ENGINEERING ══
  { id: 'ai-fundamentals', name: 'AI Fundamentals', categoryId: 'ai-engineering',
    description: 'Understand artificial intelligence fundamentals — what AI is, how it works, types of AI, and real-world applications across industries.' },
  { id: 'generative-ai', name: 'Generative AI', categoryId: 'ai-engineering',
    description: 'Learn how generative AI creates text, images, code, and audio. Understand LLMs, diffusion models, and practical generative AI workflows.' },
  { id: 'chatgpt-gemini', name: 'ChatGPT & Gemini', categoryId: 'ai-engineering',
    description: 'Master conversational AI with ChatGPT and Gemini. Learn prompting, conversation design, and integrating AI assistants into daily work.' },
  { id: 'prompt-engineering', name: 'Prompt Engineering', categoryId: 'ai-engineering',
    description: 'Master the art of writing effective AI prompts — zero-shot, few-shot, role prompting, chain-of-thought, and structured output techniques.' },
  { id: 'ai-automation', name: 'AI Automation', categoryId: 'ai-engineering',
    description: 'Automate repetitive tasks using AI tools and workflows. Connect AI to apps, schedule automations, and build AI-powered productivity systems.' },
  { id: 'ai-agents', name: 'AI Agents', categoryId: 'ai-engineering',
    description: 'Build autonomous AI agents that plan, use tools, remember context, and execute multi-step tasks with safety guardrails.' },
  { id: 'ai-apis-tools', name: 'AI APIs & Tools', categoryId: 'ai-engineering',
    description: 'Work with AI APIs (OpenAI, Gemini, Anthropic, etc.), manage API keys securely, handle rate limits, and integrate AI into applications.' },
  { id: 'ai-business-applications', name: 'AI Business Applications', categoryId: 'ai-engineering',
    description: 'Apply AI to business operations — customer support, marketing, operations, and decision-making with measurable ROI and governance.' },

  // ══ CATEGORY 2: WEB DEVELOPMENT ══
  { id: 'html-css', name: 'HTML & CSS', categoryId: 'web-development',
    description: 'Build structured, styled web pages with HTML5 semantic elements and modern CSS including Flexbox, Grid, and responsive design.' },
  { id: 'javascript', name: 'JavaScript', categoryId: 'web-development',
    description: 'Master JavaScript programming — variables, functions, DOM manipulation, events, async/await, ES6+, and modern web interactivity.' },
  { id: 'responsive-design', name: 'Responsive Design', categoryId: 'web-development',
    description: 'Create websites that work on all devices — mobile-first design, media queries, fluid layouts, and responsive images.' },
  { id: 'git-github', name: 'Git & GitHub', categoryId: 'web-development',
    description: 'Version control with Git and collaboration on GitHub — repositories, branches, commits, pull requests, and team workflows.' },
  { id: 'react', name: 'React', categoryId: 'web-development',
    description: 'Build modern user interfaces with React — components, props, state, hooks, effects, and component-driven development.' },
  { id: 'frontend-development', name: 'Frontend Development', categoryId: 'web-development',
    description: 'Complete frontend development — HTML, CSS, JavaScript, frameworks, build tools, performance, and deployment.' },
  { id: 'backend-apis', name: 'Backend & APIs', categoryId: 'web-development',
    description: 'Server-side development — REST APIs, Node.js, Express, authentication, databases, and server deployment.' },
  { id: 'databases-deployment', name: 'Databases & Deployment', categoryId: 'web-development',
    description: 'Database design and deployment — SQL/NoSQL, data modeling, hosting, CI/CD, and deploying production web applications.' },

  // ══ CATEGORY 3: PYTHON PROGRAMMING ══
  { id: 'python-fundamentals', name: 'Python Fundamentals', categoryId: 'python-programming',
    description: 'Learn Python from scratch — syntax, variables, data types, input/output, and your first Python programs.' },
  { id: 'variables-conditions', name: 'Variables & Conditions', categoryId: 'python-programming',
    description: 'Master Python variables, data types, operators, and conditional logic with if/elif/else statements.' },
  { id: 'loops-functions', name: 'Loops & Functions', categoryId: 'python-programming',
    description: 'Repetition with for/while loops and reusable code with functions, parameters, return values, and scope.' },
  { id: 'data-structures', name: 'Data Structures', categoryId: 'python-programming',
    description: 'Organize data with Python lists, tuples, sets, and dictionaries — operations, methods, and real-world use cases.' },
  { id: 'oop-python', name: 'OOP in Python', categoryId: 'python-programming',
    description: 'Object-oriented programming in Python — classes, objects, inheritance, encapsulation, polymorphism, and methods.' },
  { id: 'python-automation', name: 'Python Automation', categoryId: 'python-programming',
    description: 'Automate tasks with Python — file operations, folder organization, web scraping, Excel/CSV, and scheduled scripts.' },
  { id: 'apis-file-handling', name: 'APIs & File Handling', categoryId: 'python-programming',
    description: 'Work with files and APIs in Python — read/write files, JSON/CSV parsing, REST API consumption, and error handling.' },
  { id: 'practical-python-projects', name: 'Practical Python Projects', categoryId: 'python-programming',
    description: 'Build complete Python projects — CLI tools, automation scripts, data processors, and portfolio-worthy applications.' },

  // ══ CATEGORY 4: GRAPHIC DESIGN ══
  { id: 'design-fundamentals', name: 'Design Fundamentals', categoryId: 'graphic-design',
    description: 'Core design principles — balance, contrast, alignment, proximity, repetition, hierarchy, and visual communication.' },
  { id: 'typography-color', name: 'Typography & Color', categoryId: 'graphic-design',
    description: 'Typography fundamentals — font families, hierarchy, readability — and color theory including palettes, contrast, and psychology.' },
  { id: 'layouts-grids', name: 'Layouts & Grids', categoryId: 'graphic-design',
    description: 'Layout design — grid systems, column layouts, whitespace, visual flow, and composition for print and digital media.' },
  { id: 'canva', name: 'Canva', categoryId: 'graphic-design',
    description: 'Design with Canva — templates, brand kits, social media graphics, presentations, and export for web and print.' },
  { id: 'photoshop-gimp', name: 'Photoshop & GIMP', categoryId: 'graphic-design',
    description: 'Photo editing with Photoshop and GIMP — layers, masks, selections, retouching, color correction, and compositing.' },
  { id: 'illustrator-inkscape', name: 'Illustrator & Inkscape', categoryId: 'graphic-design',
    description: 'Vector illustration — pen tool, paths, boolean operations, logo design, and SVG export for scalable graphics.' },
  { id: 'branding-logos', name: 'Branding & Logos', categoryId: 'graphic-design',
    description: 'Brand identity — logo design, brand guidelines, color systems, typography, and visual brand applications.' },
  { id: 'social-media-graphics', name: 'Social Media Graphics', categoryId: 'graphic-design',
    description: 'Social media design — platform dimensions, templates, carousels, thumbnails, and engaging visual content.' },

  // ══ CATEGORY 5: UI/UX DESIGN ══
  { id: 'ux-fundamentals', name: 'UX Fundamentals', categoryId: 'ui-ux-design',
    description: 'User experience fundamentals — user-centered design, usability principles, information architecture, and UX laws.' },
  { id: 'user-research', name: 'User Research', categoryId: 'ui-ux-design',
    description: 'User research methods — interviews, surveys, personas, journey maps, affinity diagrams, and research synthesis.' },
  { id: 'wireframing', name: 'Wireframing', categoryId: 'ui-ux-design',
    description: 'Wireframing — low-fidelity sketches, wireframes, layout structures, content hierarchy, and rapid iteration.' },
  { id: 'figma', name: 'Figma', categoryId: 'ui-ux-design',
    description: 'Figma — interface design, auto layout, components, variants, prototyping, and collaborative design workflows.' },  // placeholder fixed below
  { id: 'interactive-prototypes', name: 'Interactive Prototypes', categoryId: 'ui-ux-design',
    description: 'Interactive prototyping — clickable prototypes, micro-interactions, user flows, and stakeholder presentations.' },
  { id: 'design-systems', name: 'Design Systems', categoryId: 'ui-ux-design',
    description: 'Design systems — design tokens, component libraries, documentation, accessibility standards, and developer handoff.' },
  { id: 'usability-testing', name: 'Usability Testing', categoryId: 'ui-ux-design',
    description: 'Usability testing — test plans, task scenarios, moderated/unmoderated testing, findings, and design iteration.' },
  { id: 'ui-ux-portfolio-projects', name: 'UI/UX Portfolio Projects', categoryId: 'ui-ux-design',
    description: 'Build a UX portfolio — case studies, project documentation, process storytelling, and portfolio presentation.' },

  // ══ CATEGORY 6: DIGITAL MARKETING ══
  { id: 'marketing-fundamentals', name: 'Marketing Fundamentals', categoryId: 'digital-marketing',
    description: 'Marketing fundamentals — marketing mix, customer funnels, segmentation, targeting, positioning, and marketing strategy.' },
  { id: 'seo-keyword-research', name: 'SEO & Keyword Research', categoryId: 'digital-marketing',
    description: 'Search engine optimization — on-page/off-page SEO, keyword research, search intent, technical SEO, and rankings.' },
  { id: 'content-marketing', name: 'Content Marketing', categoryId: 'digital-marketing',
    description: 'Content marketing — content strategy, blogging, content pillars, distribution, measurement, and audience building.' },
  { id: 'social-media-marketing', name: 'Social Media Marketing', categoryId: 'digital-marketing',
    description: 'Social media marketing — platform strategy, content calendars, community management, paid social, and analytics.' },
  { id: 'google-ads', name: 'Google Ads', categoryId: 'digital-marketing',
    description: 'Google Ads — search campaigns, keyword bidding, ad copy, landing pages, conversion tracking, and ROI optimization.' },
  { id: 'web-analytics', name: 'Web Analytics', categoryId: 'digital-marketing',
    description: 'Web analytics — Google Analytics, metrics, dashboards, conversion funnels, attribution, and data-driven decisions.' },
  { id: 'email-marketing', name: 'Email Marketing', categoryId: 'digital-marketing',
    description: 'Email marketing — list building, campaigns, automation, segmentation, copywriting, deliverability, and measurement.' },
  { id: 'campaign-planning', name: 'Campaign Planning', categoryId: 'digital-marketing',
    description: 'Campaign planning — multi-channel campaigns, briefs, budgets, timelines, creative, execution, and post-campaign analysis.' },

  // ══ CATEGORY 7: FREELANCING & ONLINE EARNING ══
  { id: 'freelancing-fundamentals', name: 'Freelancing Fundamentals', categoryId: 'freelancing',
    description: 'Freelancing basics — what freelancing is, finding clients, setting rates, contracts, and building a freelance business.' },
  { id: 'fiverr-upwork', name: 'Fiverr & Upwork', categoryId: 'freelancing',
    description: 'Freelance marketplaces — Fiverr gigs and Upwork profiles, proposals, client management, and platform best practices.' },
  { id: 'profile-portfolio', name: 'Profile & Portfolio', categoryId: 'freelancing',
    description: 'Build a freelance profile and portfolio — case studies, work samples, testimonials, and client attraction.' },
  { id: 'winning-proposals', name: 'Winning Proposals', categoryId: 'freelancing',
    description: 'Proposal writing — tailored bids, pricing, timelines, terms, and strategies to win freelance projects.' },
  { id: 'client-communication-freelance', name: 'Client Communication', categoryId: 'freelancing',
    description: 'Client communication — clear expectations, updates, difficult conversations, feedback, and long-term client relationships.' },
  { id: 'pricing-strategy', name: 'Pricing Strategy', categoryId: 'freelancing',
    description: 'Pricing for freelancers — hourly vs project rates, value-based pricing, packages, negotiations, and rate increases.' },
  { id: 'project-management', name: 'Project Management', categoryId: 'freelancing',
    description: 'Freelance project management — scope, timelines, deliverables, milestones, tools, and on-time delivery.' },
  { id: 'remote-work', name: 'Remote Work', categoryId: 'freelancing',
    description: 'Remote work — home office setup, async communication, time zones, productivity, and remote career management.' },

  // ══ CATEGORY 8: VIDEO EDITING ══
  { id: 'video-editing-fundamentals', name: 'Video Editing Fundamentals', categoryId: 'video-editing',
    description: 'Video editing basics — timeline, cuts, transitions, audio sync, export settings, and editing workflow.' },
  { id: 'visual-storytelling', name: 'Visual Storytelling', categoryId: 'video-editing',
    description: 'Visual storytelling — narrative structure, shot composition, pacing, B-roll, and emotional impact through video.' },
  { id: 'cuts-transitions', name: 'Cuts & Transitions', categoryId: 'video-editing',
    description: 'Editing techniques — straight cuts, J-cuts, L-cuts, match cuts, transitions, and pacing for viewer retention.' },
  { id: 'audio-subtitles', name: 'Audio & Subtitles', categoryId: 'video-editing',
    description: 'Audio and subtitles — voice levels, music ducking, noise reduction, captioning, and accessible video audio.' },
  { id: 'capcut', name: 'CapCut', categoryId: 'video-editing',
    description: 'CapCut mobile/desktop editing — trimming, effects, transitions, text, stickers, and short-form video creation.' },
  { id: 'premiere-openshot', name: 'Premiere Pro & OpenShot', categoryId: 'video-editing',
    description: 'Professional editing — Adobe Premiere Pro and OpenShot workflows, multicam, color, effects, and export.' },
  { id: 'color-correction', name: 'Color Correction', categoryId: 'video-editing',
    description: 'Color correction and grading — exposure, white balance, color wheels, LUTs, and consistent video color.' },
  { id: 'short-form-content', name: 'Short-Form Content', categoryId: 'video-editing',
    description: 'Short-form video — TikTok, Reels, Shorts, vertical format, hooks, captions, and retention editing.' },

  // ══ CATEGORY 9: BUSINESS & ENTREPRENEURSHIP ══
  { id: 'business-fundamentals', name: 'Business Fundamentals', categoryId: 'business-entrepreneurship',
    description: 'Business basics — business models, value propositions, operations, legal structures, and business terminology.' },
  { id: 'business-planning', name: 'Business Planning', categoryId: 'business-entrepreneurship',
    description: 'Business planning — business plans, Lean Canvas, mission/vision, goals, and strategic planning.' },
  { id: 'market-research', name: 'Market Research', categoryId: 'business-entrepreneurship',
    description: 'Market research — customer discovery, competitor analysis, market sizing, surveys, and validation.' },
  { id: 'customer-acquisition', name: 'Customer Acquisition', categoryId: 'business-entrepreneurship',
    description: 'Customer acquisition — lead generation, conversion funnels, advertising, partnerships, and customer growth.' },
  { id: 'sales-branding', name: 'Sales & Branding', categoryId: 'business-entrepreneurship',
    description: 'Sales and branding — sales conversations, closing, brand identity, positioning, and brand communication.' },
  { id: 'budgeting-finance', name: 'Budgeting & Finance', categoryId: 'business-entrepreneurship',
    description: 'Business finance — budgeting, cash flow, break-even, pricing, expenses, and financial statements.' },
  { id: 'customer-management', name: 'Customer Management', categoryId: 'business-entrepreneurship',
    description: 'Customer management — CRM, onboarding, retention, support, loyalty, and customer lifetime value.' },
  { id: 'business-growth', name: 'Business Growth', categoryId: 'business-entrepreneurship',
    description: 'Business growth — scaling, hiring, partnerships, expansion, metrics, and sustainable growth strategies.' },

  // ══ CATEGORY 10: ENGLISH & COMMUNICATION ══
  { id: 'english-grammar', name: 'English Grammar', categoryId: 'english-communication',
    description: 'English grammar — parts of speech, tenses, sentence structure, subject-verb agreement, and common errors.' },
  { id: 'vocabulary-building', name: 'Vocabulary Building', categoryId: 'english-communication',
    description: 'English vocabulary — word lists, context learning, idioms, phrases, and expanding your word power.' },
  { id: 'speaking-listening', name: 'Speaking & Listening', categoryId: 'english-communication',
    description: 'English speaking and listening — conversation practice, pronunciation, listening comprehension, and fluency.' },
  { id: 'pronunciation', name: 'Pronunciation', categoryId: 'english-communication',
    description: 'English pronunciation — sounds, stress, intonation, connected speech, and clear spoken communication.' },
  { id: 'professional-writing', name: 'Professional Writing', categoryId: 'english-communication',
    description: 'Professional writing — emails, reports, memos, business correspondence, tone, and clear workplace communication.' },
  { id: 'presentations', name: 'Presentations', categoryId: 'english-communication',
    description: 'Presentations — speech structure, slide design, delivery, body language, Q&A, and confident public speaking.' },
  { id: 'job-interviews', name: 'Job Interviews', categoryId: 'english-communication',
    description: 'Job interviews — STAR method, common questions, behavioral interviews, salary negotiation, and interview preparation.' },
  { id: 'client-communication', name: 'Client Communication', categoryId: 'english-communication',
    description: 'Client communication — professional English for client calls, emails, negotiations, and business relationships.' }
];

// ═════════════════════════════════════════════════════════════════════
// COURSE GENERATION FOR EACH SKILL (3 levels each = 240 courses)
// ═════════════════════════════════════════════════════════════════════

const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
const THUMBNAILS = ['📚','🎯','🔧','💡','⚡','📖','🛠️','🎨','🚀','✨'];

// Generate a stable course ID from skillId + level
function courseIdFor(skillId, level) {
  return `${skillId}-${level.toLowerCase().replace(/[^a-z0-9]+/g,'-')}`;
}

// Generate course title for a skill at a given level
function courseTitleFor(skillName, level) {
  const levelWords = { 'Beginner': 'Fundamentals', 'Intermediate': 'Practical', 'Advanced': 'Mastery' };
  return `${skillName} — ${levelWords[level]}`;
}

// Generate module titles for a skill with globally unique IDs
function moduleTitlesFor(skillName, level, courseId) {
  const base = [
    { title: `Getting Started with ${skillName}`, order: 1 },
    { title: `Core Concepts of ${skillName}`, order: 2 },
    { title: `Applied ${skillName}`, order: 3 }
  ];
  return base.slice(0, 2).map((m) => ({
    ...m,
    id: `${courseId}-m${m.order}`
  }));
}

// Generate lessons for a module with globally unique IDs
function lessonsFor(skillName, moduleTitle, moduleId, moduleOrder, level, courseId) {
  const levelDepth = { 'Beginner': 'introductory', 'Intermediate': 'practical', 'Advanced': 'advanced' }[level];
  return [
    {
      id: `${courseId}-${moduleId}-l1`,
      moduleId: moduleId,
      moduleTitle,
      order: 1,
      type: 'article',
      title: `Introduction to ${moduleTitle}`,
      content: `This ${levelDepth} lesson introduces ${moduleTitle} within ${skillName}. You will learn the core concepts, terminology, and foundational knowledge needed to proceed.\n\nKey topics covered:\n• What ${moduleTitle} means in the context of ${skillName}\n• Why this topic matters for learners at the ${level} level\n• Common terms and definitions you will encounter\n• How this fits into the broader ${skillName} learning path`,
      duration: '15 min'
    },
    {
      id: `${courseId}-${moduleId}-l2`,
      moduleId: moduleId,
      moduleTitle,
      order: 2,
      type: 'article',
      title: `Applying ${moduleTitle}`,
      content: `Building on the introduction, this lesson shows how to apply ${moduleTitle} in real ${skillName} scenarios.\n\nPractical examples:\n• Step-by-step walkthrough of a common task\n• Typical mistakes and how to avoid them\n• Tips for ${levelDepth} practice\n• A hands-on exercise to reinforce learning`,
      duration: '20 min'
    }
  ];
}

// Generate exercises for a course with globally unique IDs
function exercisesFor(skillName, level, courseId) {
  return [{
    id: `${courseId}-ex1`,
    title: `${skillName} Practice Exercise`,
    instructions: `Complete a hands-on exercise that applies what you learned in this ${level.toLowerCase()} ${skillName} course. Document your approach, any challenges you faced, and how you solved them. Share your work for feedback.`
  }];
}

// Generate quiz questions for a course
function quizFor(skillName, level) {
  const levelWords = { 'Beginner': 'basic', 'Intermediate': 'intermediate', 'Advanced': 'advanced' };
  return [
    { q: `What is the primary goal of learning ${skillName} at the ${level.toLowerCase()} level?`, options: ['To skip fundamentals', `To build ${levelWords[level]} ${skillName} skills`, 'To avoid practice', 'To ignore theory'], ans: 1 },
    { q: `Which of the following best describes ${skillName}?`, options: ['An unrelated topic', `A core skill in modern practice`, 'Only for experts', 'No practical use'], ans: 1 },
    { q: `How should you practice ${skillName} effectively?`, options: ['Read only', 'Hands-on practice with feedback', 'Memorize terms only', 'Skip exercises'], ans: 1 }
  ];
}

// Generate project for a course
function projectFor(skillName, level) {
  return {
    title: `${skillName} Capstone Project`,
    description: `Complete a real-world ${level.toLowerCase()}-level project that demonstrates your ${skillName} skills. Include planning, execution, documentation, and a reflection on what you learned.`
  };
}

// Generate resource links for a course
function resourcesFor(skillName) {
  return [
    { title: `${skillName} Official Documentation`, url: `https://www.doorskill.com/resources/${skillName.toLowerCase().replace(/[^a-z0-9]+/g,'-')}` },
    { title: `${skillName} Practice Guide`, url: `https://www.doorskill.com/resources/${skillName.toLowerCase().replace(/[^a-z0-9]+/g,'-')}/practice` }
  ];
}

// Build all courses
export const SKILL_COURSES = [];
let courseOrder = 1;

SKILL_LIST.forEach(skill => {
  const skillSlug = skill.id;
  const icon = SKILL_ICONS[skillSlug] || '📚';
  const catColor = CATEGORY_COLORS[skill.categoryId] || '#FFF0F5';

  LEVELS.forEach((level, levelIdx) => {
    const cid = courseIdFor(skillSlug, level);
    const modules = moduleTitlesFor(skill.name, level, cid);
    const allLessons = [];
    modules.forEach((m, mi) => {
      allLessons.push(...lessonsFor(skill.name, m.title, m.id, m.order, level, cid));
    });

    SKILL_COURSES.push({
      id: cid,
      skillId: skillSlug,
      skillName: skill.name,
      categoryId: skill.categoryId,
      title: courseTitleFor(skill.name, level),
      description: `Master ${skill.name} at the ${level.toLowerCase()} level. This course covers ${level.toLowerCase()}-appropriate concepts, hands-on exercises, quizzes, and a final project. Ideal for learners who want to build practical ${skill.name} skills through DoorSkill.`,
      level,
      difficulty: level,
      order: courseOrder++,
      estimatedDuration: level === 'Beginner' ? '3 hours' : level === 'Intermediate' ? '4.5 hours' : '6 hours',
      thumbnail: icon,
      status: 'draft',
      needsEditorialReview: false,
      sourceAttribution: 'DoorSkill Curriculum Team (Original)',
      sourceUrl: 'https://www.doorskill.com/',
      license: 'DoorSkill Original Content',
      learningObjectives: [
        `Understand core ${skill.name} concepts at the ${level.toLowerCase()} level`,
        `Apply ${skill.name} techniques in practical scenarios`,
        `Complete hands-on exercises and a final project`
      ],
      modules: modules.map(m => ({ id: m.id, title: m.title, order: m.order })),
      lessons: allLessons,
      exercises: exercisesFor(skill.name, level, cid),
      quizzes: quizFor(skill.name, level),
      project: projectFor(skill.name, level),
      resourceLinks: resourcesFor(skill.name)
    });
  });
});

// Stats helper
export function getSkills80Stats() {
  const totalCourses = SKILL_COURSES.length;
  const totalModules = SKILL_COURSES.reduce((a, c) => a + (c.modules || []).length, 0);
  const totalLessons = SKILL_COURSES.reduce((a, c) => a + (c.lessons || []).length, 0);
  const totalExercises = SKILL_COURSES.reduce((a, c) => a + (c.exercises || []).length, 0);
  const totalQuizzes = SKILL_COURSES.reduce((a, c) => a + (c.quizzes || []).length, 0);
  const totalProjects = SKILL_COURSES.filter(c => Boolean(c.project)).length;
  const byLevel = {};
  SKILL_COURSES.forEach(c => { byLevel[c.level] = (byLevel[c.level] || 0) + 1; });
  const byCategory = {};
  SKILL_LIST.forEach(s => { byCategory[s.categoryId] = (byCategory[s.categoryId] || 0) + 1; });
  return {
    categories: SKILL_CATEGORIES.length,
    skills: SKILL_LIST.length,
    courses: totalCourses,
    modules: totalModules,
    lessons: totalLessons,
    exercises: totalExercises,
    quizzes: totalQuizzes,
    projects: totalProjects,
    byLevel,
    byCategory
  };
}
