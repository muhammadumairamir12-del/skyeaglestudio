// DoorSkill 10-Skill Content Library — Part 1: AI & AI Engineering, Web Development, Python Programming
// All imported courses default to status: 'draft' until reviewed and published by Admin.

export const TECH_COURSES = [
  // ══ 1. AI & AI ENGINEERING ═════════════════════════════════════════
  {
    id: 'ai-beg-1',
    skillId: 'ai-engineering',
    skillName: 'AI & AI Engineering',
    categoryId: 'ai-engineering',
    title: 'AI & Generative AI Foundations',
    description: 'Understand how modern AI, large language models (ChatGPT, Gemini), and generative tools work in everyday life and business.',
    level: 'Beginner',
    order: 1,
    estimatedDuration: '3 hours',
    thumbnail: '🤖',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'microsoft/ai-agents-for-beginners; dair-ai/Prompt-Engineering-Guide',
    sourceUrl: 'https://github.com/dair-ai/Prompt-Engineering-Guide',
    license: 'MIT',
    learningObjectives: [
      'Explain the difference between traditional software, machine learning, and generative AI',
      'Use ChatGPT and Gemini effectively for summarizing, brainstorming, and drafting',
      'Identify AI hallucinations and verify outputs safely'
    ],
    modules: [
      { id: 'ai-beg-1-m1', title: 'How Generative AI Works', order: 1 },
      { id: 'ai-beg-1-m2', title: 'Practical Everyday AI Workflows', order: 2 }
    ],
    lessons: [
      {
        id: 'ai-beg-1-l1', moduleId: 'ai-beg-1-m1', moduleTitle: 'How Generative AI Works', order: 1, type: 'article',
        title: 'From Rules to Large Language Models',
        content: 'Traditional programs follow explicit if/else rules written by humans. Machine learning learns patterns from examples, and Large Language Models (LLMs) like ChatGPT and Gemini predict the next token in context to generate text, code, and structured plans.\n\nPractical Example: Instead of writing 500 regex rules to classify customer emails, you give an LLM clear instructions and 3 examples to categorize support tickets accurately.'
      },
      {
        id: 'ai-beg-1-l2', moduleId: 'ai-beg-1-m1', moduleTitle: 'How Generative AI Works', order: 2, type: 'article',
        title: 'Tokens, Context Windows, and Hallucinations',
        content: 'LLMs process text in chunks called tokens (roughly 3/4 of a word in English). The context window is how much conversation and reference text the model can hold at once.\n\nBecause models predict plausible text rather than querying a verified database, they can hallucinate facts. Always verify dates, citations, and code outputs before publishing.'
      },
      {
        id: 'ai-beg-1-l3', moduleId: 'ai-beg-1-m2', moduleTitle: 'Practical Everyday AI Workflows', order: 3, type: 'article',
        title: 'Using ChatGPT and Gemini for Study & Work',
        content: 'Effective AI workflows combine: (1) Role, (2) Task, (3) Context, and (4) Output Format.\n\nExample Prompt: "Act as a Python tutor. Explain Python dictionaries to a beginner using 2 real-world examples and 1 short practice exercise."'
      }
    ],
    exercises: [
      { id: 'ai-beg-1-ex1', title: 'Fact-Check an AI Summary', instructions: 'Ask ChatGPT or Gemini to summarize a topic you know well, then list 2 accurate facts and 1 gap or assumption it made.' }
    ],
    quizzes: [
      { q: 'What is a "hallucination" in generative AI?', options: ['A GPU overheating error', 'A confident but factually incorrect model output', 'A compressed image format', 'A type of API key'], ans: 1 },
      { q: 'What does a larger context window allow an LLM to do?', options: ['Run without electricity', 'Process more text/history in a single prompt', 'Bypass internet firewalls', 'Store passwords permanently'], ans: 1 }
    ],
    project: { title: 'Personal AI Study Assistant Brief', description: 'Design 3 reusable prompts (summarizer, quiz generator, and study planner) and test them on one DoorSkill topic.' },
    resourceLinks: [
      { title: 'Prompt Engineering Guide (MIT)', url: 'https://github.com/dair-ai/Prompt-Engineering-Guide' },
      { title: 'AI Agents for Beginners (MIT)', url: 'https://github.com/microsoft/ai-agents-for-beginners' }
    ]
  },
  {
    id: 'ai-beg-2',
    skillId: 'ai-engineering',
    skillName: 'AI & AI Engineering',
    categoryId: 'ai-engineering',
    title: 'Prompt Engineering Essentials',
    description: 'Master zero-shot, few-shot, role prompting, and structured output techniques to get reliable results from AI models.',
    level: 'Beginner',
    order: 2,
    estimatedDuration: '3 hours',
    thumbnail: '✍️',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'dair-ai/Prompt-Engineering-Guide',
    sourceUrl: 'https://github.com/dair-ai/Prompt-Engineering-Guide',
    license: 'MIT',
    learningObjectives: [
      'Write clear zero-shot and few-shot prompts',
      'Control tone, length, and JSON/table output formats',
      'Use step-by-step reasoning prompts for math and logic'
    ],
    modules: [
      { id: 'ai-beg-2-m1', title: 'Core Prompting Patterns', order: 1 },
      { id: 'ai-beg-2-m2', title: 'Structured Outputs & Iteration', order: 2 }
    ],
    lessons: [
      {
        id: 'ai-beg-2-l1', moduleId: 'ai-beg-2-m1', moduleTitle: 'Core Prompting Patterns', order: 1, type: 'article',
        title: 'Zero-Shot vs Few-Shot Prompting',
        content: 'Zero-shot prompting asks the model to perform a task without examples. Few-shot prompting includes 2–5 input/output pairs so the model matches your exact style and structure.\n\nExample:\nInput: "Great battery life!" -> Sentiment: Positive\nInput: "Arrived cracked." -> Sentiment: Negative'
      },
      {
        id: 'ai-beg-2-l2', moduleId: 'ai-beg-2-m2', moduleTitle: 'Structured Outputs & Iteration', order: 2, type: 'article',
        title: 'Chain-of-Thought & Format Constraints',
        content: 'Asking a model to "think step by step" improves accuracy on multi-step reasoning. Combine this with explicit format constraints such as "Return a 3-column Markdown table" or "Return valid JSON with keys title and summary."'
      }
    ],
    exercises: [
      { id: 'ai-beg-2-ex1', title: 'Convert Unstructured Notes to JSON', instructions: 'Write a few-shot prompt that extracts name, email, and role from 3 messy contact notes into clean JSON.' }
    ],
    quizzes: [
      { q: 'When should you use few-shot prompting?', options: ['When you want random creativity', 'When you need a specific output format or classification style', 'Only for image generation', 'Never with Gemini'], ans: 1 }
    ],
    project: { title: 'Prompt Template Library', description: 'Build a 5-template prompt library for writing, coding, research, customer support, and data extraction.' },
    resourceLinks: [
      { title: 'DAIR.AI Prompt Engineering Guide', url: 'https://github.com/dair-ai/Prompt-Engineering-Guide' }
    ]
  },
  {
    id: 'ai-int-1',
    skillId: 'ai-engineering',
    skillName: 'AI & AI Engineering',
    categoryId: 'ai-engineering',
    title: 'AI APIs & Workflow Automation',
    description: 'Connect LLM APIs to real apps, automate repetitive tasks, and handle rate limits, keys, and structured JSON safely.',
    level: 'Intermediate',
    order: 3,
    estimatedDuration: '4 hours',
    thumbnail: '🔌',
    status: 'draft',
    needsEditorialReview: true,
    sourceAttribution: 'ashleymcnamara/learn_to_code; dair-ai/Prompt-Engineering-Guide',
    sourceUrl: 'https://github.com/ashleymcnamara/learn_to_code',
    license: 'Check README / Custom (links curated only)',
    learningObjectives: [
      'Call an AI text generation API from backend code without exposing secret keys',
      'Validate JSON responses and handle retries/timeouts',
      'Automate content tagging and email drafting pipelines'
    ],
    modules: [
      { id: 'ai-int-1-m1', title: 'Calling AI APIs Safely', order: 1 },
      { id: 'ai-int-1-m2', title: 'Automation Pipelines', order: 2 }
    ],
    lessons: [
      {
        id: 'ai-int-1-l1', moduleId: 'ai-int-1-m1', moduleTitle: 'Calling AI APIs Safely', order: 1, type: 'article',
        title: 'Never Put Secret AI Keys in Frontend JS',
        content: 'Browser code is public. Always store AI API keys in server/worker environment variables and call them from a backend proxy or Cloudflare Worker.\n\nUse temperature=0.2 for deterministic data extraction and higher values (0.7) for creative brainstorming.'
      },
      {
        id: 'ai-int-1-l2', moduleId: 'ai-int-1-m2', moduleTitle: 'Automation Pipelines', order: 2, type: 'article',
        title: 'Designing Reliable AI Automation Steps',
        content: 'Break automations into small, testable steps: (1) Fetch input, (2) Call model with strict schema, (3) Validate fields in code, (4) Save or notify.\n\nIf validation fails, retry once with the error message before falling back to human review.'
      }
    ],
    exercises: [
      { id: 'ai-int-1-ex1', title: 'Design a Safe AI Proxy Spec', instructions: 'Write a 1-page API contract showing request body, server-side key lookup, rate limiting, and error responses.' }
    ],
    quizzes: [
      { q: 'Where should secret AI API keys be stored?', options: ['In index.html', 'In localStorage', 'In server/worker environment secrets', 'In robots.txt'], ans: 2 }
    ],
    project: { title: 'Automated Ticket Triage Pipeline', description: 'Design and document a workflow that classifies incoming user messages by urgency and routes them to the right team.' },
    resourceLinks: [
      { title: 'Learn to Code Curated Resources', url: 'https://github.com/ashleymcnamara/learn_to_code' }
    ]
  },
  {
    id: 'ai-int-2',
    skillId: 'ai-engineering',
    skillName: 'AI & AI Engineering',
    categoryId: 'ai-engineering',
    title: 'AI Tools for Productivity & Business',
    description: 'Apply AI tools across research, customer support, documentation, and small-business operations with clear ROI.',
    level: 'Intermediate',
    order: 4,
    estimatedDuration: '3.5 hours',
    thumbnail: '📊',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'microsoft/ai-agents-for-beginners',
    sourceUrl: 'https://github.com/microsoft/ai-agents-for-beginners',
    license: 'MIT',
    learningObjectives: [
      'Evaluate business tasks suited for AI assistance vs human judgment',
      'Build repeatable AI SOPs for marketing, support, and operations',
      'Measure time saved and error rates before scaling'
    ],
    modules: [
      { id: 'ai-int-2-m1', title: 'Business Use-Case Mapping', order: 1 },
      { id: 'ai-int-2-m2', title: 'Quality Control & Governance', order: 2 }
    ],
    lessons: [
      {
        id: 'ai-int-2-l1', moduleId: 'ai-int-2-m1', moduleTitle: 'Business Use-Case Mapping', order: 1, type: 'article',
        title: 'High-ROI AI Business Applications',
        content: 'The best early business wins are high-volume, text-heavy tasks with human review: drafting product descriptions, summarizing meeting notes, categorizing feedback, and answering FAQ tickets from approved docs.'
      },
      {
        id: 'ai-int-2-l2', moduleId: 'ai-int-2-m2', moduleTitle: 'Quality Control & Governance', order: 2, type: 'article',
        title: 'Human-in-the-Loop Checklists',
        content: 'Never auto-publish unverified financial, medical, or legal claims. Keep a human approval step for external customer communications and log prompt versions so quality can be audited.'
      }
    ],
    exercises: [
      { id: 'ai-int-2-ex1', title: 'Audit 5 Weekly Tasks', instructions: 'List 5 weekly tasks, score each on repetition and error risk, and pick the top candidate for AI assistance.' }
    ],
    quizzes: [
      { q: 'Which business task is safest to assist with AI first?', options: ['Final legal contract signing without review', 'Drafting internal meeting summaries for human review', 'Sharing customer passwords', 'Automated medical diagnoses'], ans: 1 }
    ],
    project: { title: 'Small-Business AI Adoption Plan', description: 'Create a 30-day AI rollout plan for a local business with 3 workflows, guardrails, and success metrics.' },
    resourceLinks: [
      { title: 'Microsoft AI Agents for Beginners', url: 'https://github.com/microsoft/ai-agents-for-beginners' }
    ]
  },
  {
    id: 'ai-adv-1',
    skillId: 'ai-engineering',
    skillName: 'AI & AI Engineering',
    categoryId: 'ai-engineering',
    title: 'Building AI Agents & Tool Use',
    description: 'Design autonomous and human-supervised AI agents using tool calling, memory, planning, and evaluation loops.',
    level: 'Advanced',
    order: 5,
    estimatedDuration: '6 hours',
    thumbnail: '🧠',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'microsoft/ai-agents-for-beginners',
    sourceUrl: 'https://github.com/microsoft/ai-agents-for-beginners',
    license: 'MIT',
    learningObjectives: [
      'Explain agentic loops: observe, plan, call tools, and verify',
      'Define safe tool schemas with strict parameter validation',
      'Implement guardrails against prompt injection and infinite loops'
    ],
    modules: [
      { id: 'ai-adv-1-m1', title: 'Agent Architecture & Tool Calling', order: 1 },
      { id: 'ai-adv-1-m2', title: 'Memory, Planning & Safety', order: 2 }
    ],
    lessons: [
      {
        id: 'ai-adv-1-l1', moduleId: 'ai-adv-1-m1', moduleTitle: 'Agent Architecture & Tool Calling', order: 1, type: 'article',
        title: 'What Makes an AI Agent Different from a Chatbot?',
        content: 'A chatbot replies to one prompt at a time. An AI agent can plan multi-step goals, invoke external tools (search, database queries, calculators), inspect results, and iterate until a stop condition is met.'
      },
      {
        id: 'ai-adv-1-l2', moduleId: 'ai-adv-1-m2', moduleTitle: 'Memory, Planning & Safety', order: 2, type: 'article',
        title: 'Guardrails, Max Steps, and Prompt Injection Defense',
        content: 'Always cap maximum tool iterations (e.g., max 8 steps), validate tool arguments server-side, treat retrieved web/user text as untrusted data, and require explicit confirmation for destructive actions.'
      }
    ],
    exercises: [
      { id: 'ai-adv-1-ex1', title: 'Write a Tool Schema', instructions: 'Define a JSON schema for a read-only `searchCourses(query, level)` tool with strict enum and length bounds.' }
    ],
    quizzes: [
      { q: 'Why must agent loops enforce a maximum step limit?', options: ['To improve font rendering', 'To prevent runaway token spend and infinite loops', 'To disable HTTPS', 'To skip validation'], ans: 1 }
    ],
    project: { title: 'Study-Coach Agent Blueprint', description: 'Architect an AI study coach with 3 read-only tools, memory summary rules, and safety guardrails.' },
    resourceLinks: [
      { title: 'Microsoft AI Agents for Beginners (MIT)', url: 'https://github.com/microsoft/ai-agents-for-beginners' }
    ]
  },
  {
    id: 'ai-adv-2',
    skillId: 'ai-engineering',
    skillName: 'AI & AI Engineering',
    categoryId: 'ai-engineering',
    title: 'RAG, Evals & Production AI Systems',
    description: 'Build grounded Retrieval-Augmented Generation (RAG) systems, write automated evals, and monitor latency and quality.',
    level: 'Advanced',
    order: 6,
    estimatedDuration: '6 hours',
    thumbnail: '⚙️',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'dair-ai/Prompt-Engineering-Guide; microsoft/ai-agents-for-beginners',
    sourceUrl: 'https://github.com/dair-ai/Prompt-Engineering-Guide',
    license: 'MIT',
    learningObjectives: [
      'Chunk, index, and retrieve documents for grounded answers',
      'Build an evaluation dataset to catch regressions',
      'Balance accuracy, latency, and token cost in production'
    ],
    modules: [
      { id: 'ai-adv-2-m1', title: 'Retrieval-Augmented Generation', order: 1 },
      { id: 'ai-adv-2-m2', title: 'Evaluation & Observability', order: 2 }
    ],
    lessons: [
      {
        id: 'ai-adv-2-l1', moduleId: 'ai-adv-2-m1', moduleTitle: 'Retrieval-Augmented Generation', order: 1, type: 'article',
        title: 'Grounding Answers with Retrieval',
        content: 'RAG reduces hallucinations by retrieving relevant source passages first and instructing the model to answer only from those passages with citations.'
      },
      {
        id: 'ai-adv-2-l2', moduleId: 'ai-adv-2-m2', moduleTitle: 'Evaluation & Observability', order: 2, type: 'article',
        title: 'Building Gold-Standard Eval Suites',
        content: 'Create 20–50 representative test cases with expected facts or rubrics. Run them whenever you change prompts, chunk sizes, or model versions.'
      }
    ],
    exercises: [
      { id: 'ai-adv-2-ex1', title: 'Design a 10-Case Eval Rubric', instructions: 'Write 10 test questions and pass/fail criteria for a course-finder assistant.' }
    ],
    quizzes: [
      { q: 'What is the main benefit of RAG?', options: ['Replacing CSS files', 'Grounding responses in up-to-date, citable source documents', 'Increasing image file size', 'Removing authentication'], ans: 1 }
    ],
    project: { title: 'Grounded Course Q&A Spec', description: 'Document chunking strategy, citation format, fallback behavior ("I do not know"), and 15 eval cases.' },
    resourceLinks: [
      { title: 'Prompt Engineering Guide — RAG', url: 'https://github.com/dair-ai/Prompt-Engineering-Guide' }
    ]
  },

  // ══ 2. WEB DEVELOPMENT ═════════════════════════════════════════════
  {
    id: 'web-beg-1',
    skillId: 'web-development',
    skillName: 'Web Development',
    categoryId: 'web-development',
    title: 'HTML5 & Semantic Web Structure',
    description: 'Build accessible, well-structured web pages using semantic HTML5 elements, forms, images, and links.',
    level: 'Beginner',
    order: 1,
    estimatedDuration: '4 hours',
    thumbnail: '🧱',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'mdn/learning-area; freeCodeCamp/freeCodeCamp',
    sourceUrl: 'https://github.com/mdn/learning-area',
    license: 'CC0-1.0 / BSD-3-Clause',
    learningObjectives: [
      'Structure pages with header, nav, main, section, article, and footer',
      'Create accessible forms with labels, input types, and validation attributes',
      'Write descriptive alt text and clean relative/absolute links'
    ],
    modules: [
      { id: 'web-beg-1-m1', title: 'Document Anatomy & Semantics', order: 1 },
      { id: 'web-beg-1-m2', title: 'Forms, Media & Accessibility', order: 2 }
    ],
    lessons: [
      {
        id: 'web-beg-1-l1', moduleId: 'web-beg-1-m1', moduleTitle: 'Document Anatomy & Semantics', order: 1, type: 'article',
        title: 'Why Semantic HTML Matters',
        content: 'Semantic tags like <header>, <main>, <article>, and <footer> tell browsers, screen readers, and search engines what each part of your page means — not just how it looks.'
      },
      {
        id: 'web-beg-1-l2', moduleId: 'web-beg-1-m2', moduleTitle: 'Forms, Media & Accessibility', order: 2, type: 'article',
        title: 'Accessible Forms and Images',
        content: 'Always pair every <input> with a <label for="..."> and give every informative <img> a concise alt description plus width and height attributes to prevent layout shift.'
      }
    ],
    exercises: [
      { id: 'web-beg-1-ex1', title: 'Build a Semantic Profile Page', instructions: 'Create an HTML page using header, main, two sections, a form with 3 labeled inputs, and a footer.' }
    ],
    quizzes: [
      { q: 'Which element should wrap the primary unique content of a page?', options: ['<div>', '<main>', '<span>', '<br>'], ans: 1 }
    ],
    project: { title: 'Personal Bio & Contact Page', description: 'Build a semantic HTML5 bio page with accessible navigation, project list, and contact form.' },
    resourceLinks: [
      { title: 'MDN Learning Area (CC0-1.0)', url: 'https://github.com/mdn/learning-area' },
      { title: 'freeCodeCamp Curriculum (BSD-3-Clause)', url: 'https://github.com/freeCodeCamp/freeCodeCamp' }
    ]
  },
  {
    id: 'web-beg-2',
    skillId: 'web-development',
    skillName: 'Web Development',
    categoryId: 'web-development',
    title: 'Responsive CSS, Flexbox & Grid',
    description: 'Style modern, mobile-first layouts using CSS variables, Flexbox, CSS Grid, and responsive media queries.',
    level: 'Beginner',
    order: 2,
    estimatedDuration: '5 hours',
    thumbnail: '🎨',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'mdn/learning-area; TheOdinProject/curriculum',
    sourceUrl: 'https://github.com/mdn/learning-area',
    license: 'CC0-1.0',
    learningObjectives: [
      'Master the CSS box model, spacing, and custom properties',
      'Align navigation and cards cleanly with Flexbox and CSS Grid',
      'Adapt layouts smoothly for mobile, tablet, and desktop screens'
    ],
    modules: [
      { id: 'web-beg-2-m1', title: 'Box Model & Flexbox', order: 1 },
      { id: 'web-beg-2-m2', title: 'CSS Grid & Mobile Breakpoints', order: 2 }
    ],
    lessons: [
      {
        id: 'web-beg-2-l1', moduleId: 'web-beg-2-m1', moduleTitle: 'Box Model & Flexbox', order: 1, type: 'article',
        title: 'Understanding box-sizing and Flexbox',
        content: 'Setting box-sizing: border-box ensures padding and borders stay inside declared widths. Use display: flex with gap, justify-content, and align-items for 1D rows and navbars.'
      },
      {
        id: 'web-beg-2-l2', moduleId: 'web-beg-2-m2', moduleTitle: 'CSS Grid & Mobile Breakpoints', order: 2, type: 'article',
        title: 'Auto-Fitting Grids with minmax()',
        content: 'grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)) creates responsive card grids that adapt automatically across screen widths with minimal media queries.'
      }
    ],
    exercises: [
      { id: 'web-beg-2-ex1', title: 'Responsive 3-Card Pricing Grid', instructions: 'Build a 3-card layout using CSS Grid that stacks to 1 column below 768px.' }
    ],
    quizzes: [
      { q: 'Which CSS property sets space between flex or grid items?', options: ['float', 'gap', 'z-index', 'overflow'], ans: 1 }
    ],
    project: { title: 'Responsive Portfolio Landing Page', description: 'Style a full mobile-friendly landing page with sticky navbar, hero, and 3-column feature grid.' },
    resourceLinks: [
      { title: 'MDN CSS Learning Area', url: 'https://github.com/mdn/learning-area' }
    ]
  },
  {
    id: 'web-int-1',
    skillId: 'web-development',
    skillName: 'Web Development',
    categoryId: 'web-development',
    title: 'Modern JavaScript, DOM & Git/GitHub',
    description: 'Make websites interactive with ES6+ JavaScript, DOM events, fetch APIs, and version control with Git & GitHub.',
    level: 'Intermediate',
    order: 3,
    estimatedDuration: '6 hours',
    thumbnail: '⚡',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'mdn/learning-area; freeCodeCamp/freeCodeCamp',
    sourceUrl: 'https://github.com/freeCodeCamp/freeCodeCamp',
    license: 'BSD-3-Clause / CC0-1.0',
    learningObjectives: [
      'Manipulate DOM elements and handle user events cleanly',
      'Fetch JSON data with async/await and handle errors gracefully',
      'Track changes, branch, and collaborate using Git and GitHub'
    ],
    modules: [
      { id: 'web-int-1-m1', title: 'DOM, Events & Async Fetch', order: 1 },
      { id: 'web-int-1-m2', title: 'Git & GitHub Workflows', order: 2 }
    ],
    lessons: [
      {
        id: 'web-int-1-l1', moduleId: 'web-int-1-m1', moduleTitle: 'DOM, Events & Async Fetch', order: 1, type: 'article',
        title: 'Safe DOM Updates and Async/Await',
        content: 'Prefer textContent over innerHTML when rendering user input to prevent XSS. Use try/catch around await fetch(url) and check response.ok before parsing JSON.'
      },
      {
        id: 'web-int-1-l2', moduleId: 'web-int-1-m2', moduleTitle: 'Git & GitHub Workflows', order: 2, type: 'article',
        title: 'Branch, Commit, and Pull Request Cycle',
        content: 'Keep main deployable: create feature branches (git checkout -b feat/search), make small atomic commits, and open Pull Requests for review.'
      }
    ],
    exercises: [
      { id: 'web-int-1-ex1', title: 'Live Search Filter', instructions: 'Write a JavaScript function that filters an array of courses by title and difficulty in real time.' }
    ],
    quizzes: [
      { q: 'Why should you use textContent instead of innerHTML for user-supplied strings?', options: ['It loads faster fonts', 'It prevents XSS script injection', 'It compresses images', 'It enables CSS Grid'], ans: 1 }
    ],
    project: { title: 'Interactive Course Explorer App', description: 'Build a filterable, searchable web app backed by JSON data and push it to a GitHub repository.' },
    resourceLinks: [
      { title: 'MDN JavaScript Guide', url: 'https://github.com/mdn/learning-area' },
      { title: 'The Odin Project Curriculum (Link)', url: 'https://github.com/TheOdinProject/curriculum' }
    ]
  },
  {
    id: 'web-int-2',
    skillId: 'web-development',
    skillName: 'Web Development',
    categoryId: 'web-development',
    title: 'React & Component-Driven Frontend',
    description: 'Build reusable UI components, manage state and effects, and structure scalable frontend apps with React.',
    level: 'Intermediate',
    order: 4,
    estimatedDuration: '6 hours',
    thumbnail: '⚛️',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'freeCodeCamp/freeCodeCamp; TheOdinProject/curriculum',
    sourceUrl: 'https://github.com/freeCodeCamp/freeCodeCamp',
    license: 'BSD-3-Clause',
    learningObjectives: [
      'Compose UIs with props, state (useState), and side effects (useEffect)',
      'Lift shared state and handle loading/error/empty UI states',
      'Organize components and custom hooks cleanly'
    ],
    modules: [
      { id: 'web-int-2-m1', title: 'Components, Props & State', order: 1 },
      { id: 'web-int-2-m2', title: 'Lists, Forms & Data Fetching', order: 2 }
    ],
    lessons: [
      {
        id: 'web-int-2-l1', moduleId: 'web-int-2-m1', moduleTitle: 'Components, Props & State', order: 1, type: 'article',
        title: 'Thinking in Components and Props',
        content: 'Break pages into small, single-purpose components. Pass data down via props and notify parent components via callback functions.'
      },
      {
        id: 'web-int-2-l2', moduleId: 'web-int-2-m2', moduleTitle: 'Lists, Forms & Data Fetching', order: 2, type: 'article',
        title: 'Keys, Controlled Inputs, and Effects',
        content: 'Always use stable unique IDs (not array indexes) for list keys, and clean up subscriptions or abort controllers inside useEffect.'
      }
    ],
    exercises: [
      { id: 'web-int-2-ex1', title: 'Task Tracker Component', instructions: 'Design a React component spec with add, toggle-complete, and filter-by-status state.' }
    ],
    quizzes: [
      { q: 'Why should React list items have stable unique keys?', options: ['For CSS color contrast', 'So React can track item identity across re-renders', 'To enable HTTPS', 'To minify JS'], ans: 1 }
    ],
    project: { title: 'Interactive Quiz Flashcard App', description: 'Build a multi-card study app with score tracking and progress indicator.' },
    resourceLinks: [
      { title: 'freeCodeCamp Front End Libraries', url: 'https://github.com/freeCodeCamp/freeCodeCamp' }
    ]
  },
  {
    id: 'web-adv-1',
    skillId: 'web-development',
    skillName: 'Web Development',
    categoryId: 'web-development',
    title: 'Backend APIs, Databases & Auth Security',
    description: 'Design REST APIs, model relational and NoSQL databases, implement token authentication, and prevent common web vulnerabilities.',
    level: 'Advanced',
    order: 5,
    estimatedDuration: '7 hours',
    thumbnail: '🔐',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'freeCodeCamp/freeCodeCamp; mdn/learning-area',
    sourceUrl: 'https://github.com/freeCodeCamp/freeCodeCamp',
    license: 'BSD-3-Clause / CC0-1.0',
    learningObjectives: [
      'Design clean REST endpoints with proper HTTP status codes',
      'Model collections/tables and enforce server-side authorization',
      'Defend against XSS, CSRF, SQL/NoSQL injection, and open redirects'
    ],
    modules: [
      { id: 'web-adv-1-m1', title: 'REST API & Database Design', order: 1 },
      { id: 'web-adv-1-m2', title: 'Authentication & Security Hardening', order: 2 }
    ],
    lessons: [
      {
        id: 'web-adv-1-l1', moduleId: 'web-adv-1-m1', moduleTitle: 'REST API & Database Design', order: 1, type: 'article',
        title: 'Designing Predictable Endpoints & Status Codes',
        content: 'Use 200/201 for success, 400 for validation errors, 401 for unauthenticated, 403 for forbidden, and 404 for missing resources. Validate all payloads on the server.'
      },
      {
        id: 'web-adv-1-l2', moduleId: 'web-adv-1-m2', moduleTitle: 'Authentication & Security Hardening', order: 2, type: 'article',
        title: 'Never Trust Client-Side Role Checks Alone',
        content: 'UI hiding is convenience, not security. Always verify JWT/ID tokens and ownership/role rules on the backend or database security rules.'
      }
    ],
    exercises: [
      { id: 'web-adv-1-ex1', title: 'Audit an Endpoint for Authorization', instructions: 'Review a sample POST /api/grade endpoint and list 3 checks needed to stop score tampering.' }
    ],
    quizzes: [
      { q: 'Which HTTP status code represents an authenticated user lacking permission?', options: ['200', '401', '403', '404'], ans: 2 }
    ],
    project: { title: 'Secure Course Enrollment API Spec', description: 'Design endpoints, Firestore/SQL schema, auth token verification, and rate-limiting rules.' },
    resourceLinks: [
      { title: 'freeCodeCamp Back End & APIs', url: 'https://github.com/freeCodeCamp/freeCodeCamp' }
    ]
  },
  {
    id: 'web-adv-2',
    skillId: 'web-development',
    skillName: 'Web Development',
    categoryId: 'web-development',
    title: 'Web Performance, SEO & Cloud Deployment',
    description: 'Optimize Core Web Vitals (LCP, INP, CLS), technical SEO, caching headers, and deploy production sites reliably.',
    level: 'Advanced',
    order: 6,
    estimatedDuration: '5 hours',
    thumbnail: '🚀',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'mdn/learning-area',
    sourceUrl: 'https://github.com/mdn/learning-area',
    license: 'CC0-1.0',
    learningObjectives: [
      'Improve LCP, INP, and CLS using WebP images, preconnect, and layout dimensions',
      'Configure canonicals, sitemaps, robots.txt, and JSON-LD',
      'Set HTTP Cache-Control and security headers on edge/static hosts'
    ],
    modules: [
      { id: 'web-adv-2-m1', title: 'Core Web Vitals & Asset Optimization', order: 1 },
      { id: 'web-adv-2-m2', title: 'Deployment, Caching & Headers', order: 2 }
    ],
    lessons: [
      {
        id: 'web-adv-2-l1', moduleId: 'web-adv-2-m1', moduleTitle: 'Core Web Vitals & Asset Optimization', order: 1, type: 'article',
        title: 'Optimizing LCP, INP, and CLS',
        content: 'Compress hero assets to WebP/AVIF, add preconnect for font/CDN origins, avoid render-blocking document.write, and always set width/height on images.'
      },
      {
        id: 'web-adv-2-l2', moduleId: 'web-adv-2-m2', moduleTitle: 'Deployment, Caching & Headers', order: 2, type: 'article',
        title: 'Production Caching & Security Headers',
        content: 'Serve immutable assets with long max-age, keep service workers on no-cache, and set HSTS, X-Content-Type-Options: nosniff, and Referrer-Policy.'
      }
    ],
    exercises: [
      { id: 'web-adv-2-ex1', title: 'Lighthouse Pre-Flight Checklist', instructions: 'Audit a sample page for 5 speed/SEO bottlenecks and write the exact HTML/header fixes.' }
    ],
    quizzes: [
      { q: 'Which Core Web Vital measures visual layout stability?', options: ['LCP', 'INP', 'CLS', 'TTFB'], ans: 2 }
    ],
    project: { title: 'Production Deployment Runbook', description: 'Create a complete pre-deploy checklist covering WebP assets, SEO tags, security headers, and smoke tests.' },
    resourceLinks: [
      { title: 'MDN Web Performance', url: 'https://github.com/mdn/learning-area' }
    ]
  },

  // ══ 3. PYTHON PROGRAMMING ══════════════════════════════════════════
  {
    id: 'py-beg-1',
    skillId: 'python-programming',
    skillName: 'Python Programming',
    categoryId: 'python-programming',
    title: 'Python Basics: Variables, Conditions & Loops',
    description: 'Start coding in Python from scratch — variables, data types, user input, if/else logic, and for/while loops.',
    level: 'Beginner',
    order: 1,
    estimatedDuration: '5 hours',
    thumbnail: '🐍',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'Asabeneh/30-Days-Of-Python',
    sourceUrl: 'https://github.com/Asabeneh/30-Days-Of-Python',
    license: 'Check README / MIT-style educational adaptation',
    learningObjectives: [
      'Store and transform numbers, strings, and booleans in Python',
      'Write branching logic with if, elif, and else',
      'Repeat tasks cleanly with for and while loops'
    ],
    modules: [
      { id: 'py-beg-1-m1', title: 'Variables, Strings & Numbers', order: 1 },
      { id: 'py-beg-1-m2', title: 'Conditionals & Loops', order: 2 }
    ],
    lessons: [
      {
        id: 'py-beg-1-l1', moduleId: 'py-beg-1-m1', moduleTitle: 'Variables, Strings & Numbers', order: 1, type: 'article',
        title: 'Variables, Types, and f-Strings',
        content: 'Python variables do not require explicit type declarations:\n\nname = "Amina"\nscore = 92\nprint(f"{name} scored {score}%")\n\nUse type() to inspect types and int()/float()/str() to convert safely.'
      },
      {
        id: 'py-beg-1-l2', moduleId: 'py-beg-1-m2', moduleTitle: 'Conditionals & Loops', order: 2, type: 'article',
        title: 'Control Flow with if/elif/else and for Loops',
        content: 'Indentation (4 spaces) defines blocks in Python:\n\nfor i in range(1, 6):\n    if i % 2 == 0:\n        print(i, "is even")'
      }
    ],
    exercises: [
      { id: 'py-beg-1-ex1', title: 'Grade Calculator Script', instructions: 'Write a Python script that reads a numeric score (0–100) and prints A, B, C, or Needs Practice.' }
    ],
    quizzes: [
      { q: 'How does Python define code blocks inside an if statement or loop?', options: ['Curly braces {}', 'Indentation', 'Semicolons ;', 'HTML tags'], ans: 1 }
    ],
    project: { title: 'Number Guessing Game', description: 'Build a CLI guessing game with attempt counter, hints (too high/low), and replay prompt.' },
    resourceLinks: [
      { title: '30 Days of Python', url: 'https://github.com/Asabeneh/30-Days-Of-Python' }
    ]
  },
  {
    id: 'py-beg-2',
    skillId: 'python-programming',
    skillName: 'Python Programming',
    categoryId: 'python-programming',
    title: 'Functions, Lists & Dictionaries in Python',
    description: 'Write reusable functions and organize real-world data using Python lists, tuples, sets, and dictionaries.',
    level: 'Beginner',
    order: 2,
    estimatedDuration: '5 hours',
    thumbnail: '📦',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'Asabeneh/30-Days-Of-Python',
    sourceUrl: 'https://github.com/Asabeneh/30-Days-Of-Python',
    license: 'Educational adaptation (attribution preserved)',
    learningObjectives: [
      'Define functions with parameters, defaults, and return values',
      'Use lists and dictionaries to model structured records',
      'Iterate and filter collections with list comprehensions'
    ],
    modules: [
      { id: 'py-beg-2-m1', title: 'Reusable Functions', order: 1 },
      { id: 'py-beg-2-m2', title: 'Lists, Sets & Dictionaries', order: 2 }
    ],
    lessons: [
      {
        id: 'py-beg-2-l1', moduleId: 'py-beg-2-m1', moduleTitle: 'Reusable Functions', order: 1, type: 'article',
        title: 'Parameters, Return Values, and Scope',
        content: 'def calculate_average(scores):\n    if not scores:\n        return 0\n    return sum(scores) / len(scores)\n\nReturning values (instead of only printing) lets other functions reuse the result.'
      },
      {
        id: 'py-beg-2-l2', moduleId: 'py-beg-2-m2', moduleTitle: 'Lists, Sets & Dictionaries', order: 2, type: 'article',
        title: 'Working with Dictionaries',
        content: 'Dictionaries map keys to values for fast lookup:\n\nstudent = {"name": "Bilal", "xp": 140}\nprint(student.get("xp", 0))'
      }
    ],
    exercises: [
      { id: 'py-beg-2-ex1', title: 'Word Frequency Counter', instructions: 'Write a function that takes a sentence and returns a dictionary counting how many times each word appears.' }
    ],
    quizzes: [
      { q: 'Which method safely retrieves a dictionary key with a fallback default?', options: ['.push()', '.get(key, default)', '.append()', '.split()'], ans: 1 }
    ],
    project: { title: 'CLI Contact & Expense Tracker', description: 'Build a menu-driven program storing contacts or expenses in a list of dictionaries.' },
    resourceLinks: [
      { title: '30 Days of Python — Functions & Dicts', url: 'https://github.com/Asabeneh/30-Days-Of-Python' }
    ]
  },
  {
    id: 'py-int-1',
    skillId: 'python-programming',
    skillName: 'Python Programming',
    categoryId: 'python-programming',
    title: 'Object-Oriented Programming (OOP) & Modules',
    description: 'Structure larger Python programs using classes, objects, inheritance, exceptions, and clean modules.',
    level: 'Intermediate',
    order: 3,
    estimatedDuration: '6 hours',
    thumbnail: '🧩',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'Asabeneh/30-Days-Of-Python',
    sourceUrl: 'https://github.com/Asabeneh/30-Days-Of-Python',
    license: 'Educational adaptation (attribution preserved)',
    learningObjectives: [
      'Create classes with __init__ and instance methods',
      'Use inheritance and composition appropriately',
      'Handle errors cleanly with try/except and custom modules'
    ],
    modules: [
      { id: 'py-int-1-m1', title: 'Classes & Methods', order: 1 },
      { id: 'py-int-1-m2', title: 'Error Handling & Packages', order: 2 }
    ],
    lessons: [
      {
        id: 'py-int-1-l1', moduleId: 'py-int-1-m1', moduleTitle: 'Classes & Methods', order: 1, type: 'article',
        title: 'Classes, Instances, and __init__',
        content: 'class Course:\n    def __init__(self, title, level):\n        self.title = title\n        self.level = level\n\n    def summary(self):\n        return f"{self.title} ({self.level})"'
      },
      {
        id: 'py-int-1-l2', moduleId: 'py-int-1-m2', moduleTitle: 'Error Handling & Packages', order: 2, type: 'article',
        title: 'Defensive Error Handling with try/except',
        content: 'Catch specific exceptions like ValueError or FileNotFoundError instead of bare except:, so real bugs are never silently swallowed.'
      }
    ],
    exercises: [
      { id: 'py-int-1-ex1', title: 'BankAccount Class', instructions: 'Implement a BankAccount class with deposit, withdraw (preventing negative balance), and balance summary.' }
    ],
    quizzes: [
      { q: 'What is the purpose of __init__ in a Python class?', options: ['To delete the class', 'To initialize a new instance attributes', 'To import modules', 'To sort lists'], ans: 1 }
    ],
    project: { title: 'Library Inventory Manager', description: 'Build an OOP library system with Book, Member, and borrow/return methods plus unit tests.' },
    resourceLinks: [
      { title: '30 Days of Python — Classes & Objects', url: 'https://github.com/Asabeneh/30-Days-Of-Python' }
    ]
  },
  {
    id: 'py-int-2',
    skillId: 'python-programming',
    skillName: 'Python Programming',
    categoryId: 'python-programming',
    title: 'File Handling, CSV/JSON & Web APIs',
    description: 'Read and write files, parse CSV and JSON datasets, and fetch live data from REST APIs with Python.',
    level: 'Intermediate',
    order: 4,
    estimatedDuration: '5.5 hours',
    thumbnail: '📂',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'Asabeneh/30-Days-Of-Python',
    sourceUrl: 'https://github.com/Asabeneh/30-Days-Of-Python',
    license: 'Educational adaptation (attribution preserved)',
    learningObjectives: [
      'Read/write files safely using with open(...)',
      'Parse and export CSV and JSON data',
      'Consume REST APIs with timeouts and status checks'
    ],
    modules: [
      { id: 'py-int-2-m1', title: 'Files, CSV & JSON', order: 1 },
      { id: 'py-int-2-m2', title: 'Calling REST APIs', order: 2 }
    ],
    lessons: [
      {
        id: 'py-int-2-l1', moduleId: 'py-int-2-m1', moduleTitle: 'Files, CSV & JSON', order: 1, type: 'article',
        title: 'Context Managers and JSON Persistence',
        content: 'Always use with open("data.json", "w", encoding="utf-8") as f: so files close automatically even if an error occurs.'
      },
      {
        id: 'py-int-2-l2', moduleId: 'py-int-2-m2', moduleTitle: 'Calling REST APIs', order: 2, type: 'article',
        title: 'HTTP Requests, Timeouts & Status Codes',
        content: 'When calling APIs, always pass a timeout (e.g., timeout=10) and call response.raise_for_status() before reading response.json().'
      }
    ],
    exercises: [
      { id: 'py-int-2-ex1', title: 'CSV to JSON Converter', instructions: 'Write a script that reads a CSV of student scores and outputs a clean JSON summary with average score.' }
    ],
    quizzes: [
      { q: 'Why use a "with open(...)" block in Python?', options: ['It encrypts the file automatically', 'It guarantees the file is closed when the block exits', 'It runs on GPU', 'It converts PNG to WebP'], ans: 1 }
    ],
    project: { title: 'Weather & Currency CLI Report', description: 'Fetch JSON from a public API, format a summary table, and save a daily log file.' },
    resourceLinks: [
      { title: '30 Days of Python — File Handling & APIs', url: 'https://github.com/Asabeneh/30-Days-Of-Python' }
    ]
  },
  {
    id: 'py-adv-1',
    skillId: 'python-programming',
    skillName: 'Python Programming',
    categoryId: 'python-programming',
    title: 'Python Automation & Task Scripting',
    description: 'Automate folder organization, batch image/PDF workflows, scheduled reports, and CLI tools with Python.',
    level: 'Advanced',
    order: 5,
    estimatedDuration: '6 hours',
    thumbnail: '🤖',
    status: 'draft',
    needsEditorialReview: true,
    sourceAttribution: 'Asabeneh/30-Days-Of-Python (Note: UniversityOfHelsinkiTKK/Python-MOOC and atbswp/atbswp were unreachable)',
    sourceUrl: 'https://github.com/Asabeneh/30-Days-Of-Python',
    license: 'Educational adaptation',
    learningObjectives: [
      'Traverse directories and rename/organize files with pathlib',
      'Build parameterized CLI scripts using argparse',
      'Write dry-run modes and logging for safe automation'
    ],
    modules: [
      { id: 'py-adv-1-m1', title: 'Pathlib & Safe File Automation', order: 1 },
      { id: 'py-adv-1-m2', title: 'CLI Tools & Testing', order: 2 }
    ],
    lessons: [
      {
        id: 'py-adv-1-l1', moduleId: 'py-adv-1-m1', moduleTitle: 'Pathlib & Safe File Automation', order: 1, type: 'article',
        title: 'Safe Automation with pathlib and Dry Runs',
        content: 'Before moving or deleting files in a script, add a --dry-run flag that prints planned actions without modifying disk state.'
      },
      {
        id: 'py-adv-1-l2', moduleId: 'py-adv-1-m2', moduleTitle: 'CLI Tools & Testing', order: 2, type: 'article',
        title: 'Writing Automated Tests with unittest/pytest',
        content: 'Test core logic functions independently of disk or network side effects so your automation scripts stay reliable as they grow.'
      }
    ],
    exercises: [
      { id: 'py-adv-1-ex1', title: 'Downloads Folder Organizer', instructions: 'Write a script using pathlib that groups files by extension (.pdf, .png, .csv) with a --dry-run option.' }
    ],
    quizzes: [
      { q: 'Why include a --dry-run flag in file-automation scripts?', options: ['To preview changes safely without modifying files', 'To increase CPU temperature', 'To skip Python syntax checks', 'To delete backups'], ans: 0 }
    ],
    project: { title: 'Batch Asset & Report Automator', description: 'Build a tested CLI tool that validates filenames, generates a summary CSV, and logs all actions.' },
    resourceLinks: [
      { title: '30 Days of Python', url: 'https://github.com/Asabeneh/30-Days-Of-Python' }
    ]
  },
  {
    id: 'py-adv-2',
    skillId: 'python-programming',
    skillName: 'Python Programming',
    categoryId: 'python-programming',
    title: 'Backend Web APIs & Data Pipelines in Python',
    description: 'Build structured Python APIs, validate inputs, optimize data processing, and package production-ready projects.',
    level: 'Advanced',
    order: 6,
    estimatedDuration: '6.5 hours',
    thumbnail: '⚡',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'practical-tutorials/project-based-learning; Asabeneh/30-Days-Of-Python',
    sourceUrl: 'https://github.com/practical-tutorials/project-based-learning',
    license: 'MIT',
    learningObjectives: [
      'Structure Python services with virtual environments and requirements',
      'Validate API inputs and return clean JSON error payloads',
      'Profile slow loops and optimize with generators/comprehensions'
    ],
    modules: [
      { id: 'py-adv-2-m1', title: 'Service Structure & Validation', order: 1 },
      { id: 'py-adv-2-m2', title: 'Performance & Packaging', order: 2 }
    ],
    lessons: [
      {
        id: 'py-adv-2-l1', moduleId: 'py-adv-2-m1', moduleTitle: 'Service Structure & Validation', order: 1, type: 'article',
        title: 'Clean Project Layout & Virtual Environments',
        content: 'Isolate dependencies per project with python -m venv .venv and pin versions so teammates and CI reproduce builds reliably.'
      },
      {
        id: 'py-adv-2-l2', moduleId: 'py-adv-2-m2', moduleTitle: 'Performance & Packaging', order: 2, type: 'article',
        title: 'Generators & Memory-Efficient Processing',
        content: 'When processing large logs or CSVs, stream rows line-by-line with generators instead of loading entire files into RAM.'
      }
    ],
    exercises: [
      { id: 'py-adv-2-ex1', title: 'Streaming Log Analyzer', instructions: 'Write a generator function that yields only ERROR lines from a multi-megabyte log file.' }
    ],
    quizzes: [
      { q: 'Why use a Python generator for huge files?', options: ['It streams items lazily with low memory usage', 'It converts Python to HTML', 'It disables type checking', 'It removes UTF-8 support'], ans: 0 }
    ],
    project: { title: 'RESTful Study-Tracker Microservice', description: 'Build a clean Python API/CLI service with input validation, JSON storage, and automated tests.' },
    resourceLinks: [
      { title: 'Project-Based Learning (MIT)', url: 'https://github.com/practical-tutorials/project-based-learning' }
    ]
  }
];
