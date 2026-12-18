// DoorSkill 10-Skill Content Library — Part 2: Graphic Design, UI/UX Design, Video Editing
// All imported courses default to status: 'draft' until reviewed and published by Admin.

export const CREATIVE_COURSES = [
  // ══ 4. GRAPHIC DESIGN ══════════════════════════════════════════════
  {
    id: 'gd-beg-1',
    skillId: 'graphic-design',
    skillName: 'Graphic Design',
    categoryId: 'graphic-design',
    title: 'Graphic Design Fundamentals: Color, Typography & Layout',
    description: 'Learn core visual hierarchy, color harmony, font pairing, and balanced grid layouts for digital and print graphics.',
    level: 'Beginner',
    order: 1,
    estimatedDuration: '4 hours',
    thumbnail: '🎨',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'bradtraversy/design-resources-for-developers',
    sourceUrl: 'https://github.com/bradtraversy/design-resources-for-developers',
    license: 'MIT',
    learningObjectives: [
      'Apply contrast, alignment, proximity, and repetition to any layout',
      'Choose accessible color palettes with WCAG-compliant text contrast',
      'Pair display and body fonts cleanly without clutter'
    ],
    modules: [
      { id: 'gd-beg-1-m1', title: 'Typography & Color Systems', order: 1 },
      { id: 'gd-beg-1-m2', title: 'Grids & Visual Hierarchy', order: 2 }
    ],
    lessons: [
      {
        id: 'gd-beg-1-l1', moduleId: 'gd-beg-1-m1', moduleTitle: 'Typography & Color Systems', order: 1, type: 'article',
        title: 'The 60-30-10 Color Rule & Contrast',
        content: 'Use 60% neutral background, 30% secondary surface, and 10% accent color. Keep body text contrast at 4.5:1 or higher so designs stay readable on phones in sunlight.'
      },
      {
        id: 'gd-beg-1-l2', moduleId: 'gd-beg-1-m2', moduleTitle: 'Grids & Visual Hierarchy', order: 2, type: 'article',
        title: 'Guiding the Eye with Size, Weight & Whitespace',
        content: 'Every design needs one clear focal point. Generous whitespace is not empty space — it separates groups and makes key headlines scannable.'
      }
    ],
    exercises: [
      { id: 'gd-beg-1-ex1', title: 'Rebalance a Cluttered Flyer', instructions: 'Take a 4-line event announcement and sketch a layout using 2 font weights, a 60-30-10 palette, and clear margins.' }
    ],
    quizzes: [
      { q: 'What is the minimum recommended contrast ratio for normal body text?', options: ['1.5:1', '2.5:1', '4.5:1', '12:1'], ans: 2 }
    ],
    project: { title: 'Event Poster & Brand Palette Sheet', description: 'Create a 1-page brand color palette, font pair, and promotional poster layout.' },
    resourceLinks: [
      { title: 'Design Resources for Developers (MIT)', url: 'https://github.com/bradtraversy/design-resources-for-developers' }
    ]
  },
  {
    id: 'gd-beg-2',
    skillId: 'graphic-design',
    skillName: 'Graphic Design',
    categoryId: 'graphic-design',
    title: 'Social Media Graphics with Canva & Free Tools',
    description: 'Design scroll-stopping Instagram, YouTube, and LinkedIn graphics using Canva templates, grids, and brand kits.',
    level: 'Beginner',
    order: 2,
    estimatedDuration: '3.5 hours',
    thumbnail: '📱',
    status: 'draft',
    needsEditorialReview: true,
    sourceAttribution: 'bradtraversy/design-resources-for-developers',
    sourceUrl: 'https://github.com/bradtraversy/design-resources-for-developers',
    license: 'MIT (external tool links curated)',
    learningObjectives: [
      'Set correct aspect ratios for Instagram, YouTube thumbnails, and LinkedIn',
      'Customize templates into a consistent brand style',
      'Export crisp PNG, JPG, and WebP assets without pixelation'
    ],
    modules: [
      { id: 'gd-beg-2-m1', title: 'Platform Dimensions & Templates', order: 1 },
      { id: 'gd-beg-2-m2', title: 'Carousel & Thumbnail Design', order: 2 }
    ],
    lessons: [
      {
        id: 'gd-beg-2-l1', moduleId: 'gd-beg-2-m1', moduleTitle: 'Platform Dimensions & Templates', order: 1, type: 'article',
        title: 'Safe Margins and Readable Mobile Text',
        content: 'Most social feeds are viewed on small screens. Keep headlines under 6–8 words, use large bold type, and leave safe padding around edges so platform UI icons never cover your text.'
      },
      {
        id: 'gd-beg-2-l2', moduleId: 'gd-beg-2-m2', moduleTitle: 'Carousel & Thumbnail Design', order: 2, type: 'article',
        title: 'Designing 5-Slide Educational Carousels',
        content: 'Slide 1: Clear hook. Slides 2–4: One idea per slide with visual cues. Slide 5: Summary and single call to action.'
      }
    ],
    exercises: [
      { id: 'gd-beg-2-ex1', title: '3-Slide Social Carousel', instructions: 'Design a 3-slide carousel teaching one tip from your favorite skill using consistent colors and margins.' }
    ],
    quizzes: [
      { q: 'Why keep headlines short on social media thumbnails?', options: ['To reduce file permissions', 'So viewers can read them in under 1 second on mobile', 'To disable alt text', 'To avoid PNG format'], ans: 1 }
    ],
    project: { title: 'Social Media Launch Kit', description: 'Create 1 profile banner, 1 YouTube thumbnail, and 1 5-slide educational carousel.' },
    resourceLinks: [
      { title: 'Free Stock Photos, Icons & Color Tools', url: 'https://github.com/bradtraversy/design-resources-for-developers' }
    ]
  },
  {
    id: 'gd-int-1',
    skillId: 'graphic-design',
    skillName: 'Graphic Design',
    categoryId: 'graphic-design',
    title: 'Photo Editing & Retouching (GIMP / Photoshop)',
    description: 'Master layers, masks, selections, color correction, and non-destructive photo editing workflows.',
    level: 'Intermediate',
    order: 3,
    estimatedDuration: '5 hours',
    thumbnail: '🖼️',
    status: 'draft',
    needsEditorialReview: true,
    sourceAttribution: 'GNOME/gimp (GPL software docs referenced as external link)',
    sourceUrl: 'https://github.com/GNOME/gimp',
    license: 'GPL (External link only — no GPL source copied)',
    learningObjectives: [
      'Work non-destructively with layers and layer masks',
      'Adjust exposure, white balance, and curves cleanly',
      'Remove backgrounds and composite subjects naturally'
    ],
    modules: [
      { id: 'gd-int-1-m1', title: 'Layers, Masks & Selections', order: 1 },
      { id: 'gd-int-1-m2', title: 'Color Grading & Compositing', order: 2 }
    ],
    lessons: [
      {
        id: 'gd-int-1-l1', moduleId: 'gd-int-1-m1', moduleTitle: 'Layers, Masks & Selections', order: 1, type: 'article',
        title: 'Why Layer Masks Beat the Eraser Tool',
        content: 'Erasing pixels destroys image data permanently. Layer masks hide or reveal areas using black and white paint, letting you refine edges anytime.'
      },
      {
        id: 'gd-int-1-l2', moduleId: 'gd-int-1-m2', moduleTitle: 'Color Grading & Compositing', order: 2, type: 'article',
        title: 'Matching Lighting and Shadows in Composites',
        content: 'When placing a subject on a new background, match color temperature, edge softness, and cast shadow direction so the composite looks believable.'
      }
    ],
    exercises: [
      { id: 'gd-int-1-ex1', title: 'Clean Background Masking', instructions: 'Mask a product photo onto a clean gradient background and add a subtle soft drop shadow.' }
    ],
    quizzes: [
      { q: 'On a layer mask, what does painting with black do?', options: ['Permanently deletes the file', 'Hides that part of the layer non-destructively', 'Flattens all layers', 'Converts RGB to CMYK'], ans: 1 }
    ],
    project: { title: 'Product Hero Banner Composite', description: 'Retouch a product photo, balance colors, and export web-ready WebP and print-ready PNG versions.' },
    resourceLinks: [
      { title: 'GIMP Official Repository & Docs', url: 'https://github.com/GNOME/gimp' }
    ]
  },
  {
    id: 'gd-int-2',
    skillId: 'graphic-design',
    skillName: 'Graphic Design',
    categoryId: 'graphic-design',
    title: 'Vector Illustration & Logos (Inkscape / Illustrator)',
    description: 'Create infinitely scalable vector logos, icons, and illustrations using Bezier curves, boolean ops, and SVG export.',
    level: 'Intermediate',
    order: 4,
    estimatedDuration: '5.5 hours',
    thumbnail: '✒️',
    status: 'draft',
    needsEditorialReview: true,
    sourceAttribution: 'inkscape/inkscape (CC-BY-SA / GPL docs referenced as external link)',
    sourceUrl: 'https://github.com/inkscape/inkscape',
    license: 'CC-BY-SA (External link + original exercises)',
    learningObjectives: [
      'Draw crisp shapes with the Pen (Bezier) tool and boolean operations',
      'Design logos that work in 1-color monochrome and at 16px favicon size',
      'Export clean, lightweight SVG files'
    ],
    modules: [
      { id: 'gd-int-2-m1', title: 'Paths, Nodes & Boolean Shapes', order: 1 },
      { id: 'gd-int-2-m2', title: 'Logo Construction & SVG Export', order: 2 }
    ],
    lessons: [
      {
        id: 'gd-int-2-l1', moduleId: 'gd-int-2-m1', moduleTitle: 'Paths, Nodes & Boolean Shapes', order: 1, type: 'article',
        title: 'Vector vs Raster: Why Logos Must Be Vector',
        content: 'Raster images (PNG/JPG) are made of pixels and blur when enlarged. Vector graphics (SVG) use mathematical paths so logos stay razor-sharp from a 16px browser tab to a billboard.'
      },
      {
        id: 'gd-int-2-l2', moduleId: 'gd-int-2-m2', moduleTitle: 'Logo Construction & SVG Export', order: 2, type: 'article',
        title: 'The Monochrome & Small-Size Logo Test',
        content: 'Test every logo in pure black on white and at 32×32px. If details disappear or turn muddy, simplify the geometry.'
      }
    ],
    exercises: [
      { id: 'gd-int-2-ex1', title: 'Geometric Icon Set', instructions: 'Create 4 matching 24×24px vector icons using consistent 2px stroke weight and rounded caps.' }
    ],
    quizzes: [
      { q: 'Which format keeps a logo sharp at any display size?', options: ['BMP', 'SVG', 'GIF', 'ICO 16px'], ans: 1 }
    ],
    project: { title: 'Minimalist Brand Logo + Favicon', description: 'Design a vector mark, wordmark, and 32×32px favicon exported as SVG and PNG.' },
    resourceLinks: [
      { title: 'Inkscape Vector Graphics Repository', url: 'https://github.com/inkscape/inkscape' }
    ]
  },
  {
    id: 'gd-adv-1',
    skillId: 'graphic-design',
    skillName: 'Graphic Design',
    categoryId: 'graphic-design',
    title: 'Complete Brand Identity Systems',
    description: 'Build end-to-end brand guidelines covering logo usage, typography scales, color tokens, packaging, and mockups.',
    level: 'Advanced',
    order: 5,
    estimatedDuration: '6 hours',
    thumbnail: '🏷️',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'bradtraversy/design-resources-for-developers',
    sourceUrl: 'https://github.com/bradtraversy/design-resources-for-developers',
    license: 'MIT',
    learningObjectives: [
      'Translate business positioning into a visual brand system',
      'Write clear brand guidelines with do/don’t examples',
      'Prepare print (CMYK/300dpi) and digital (RGB/WebP) deliverables'
    ],
    modules: [
      { id: 'gd-adv-1-m1', title: 'Brand Strategy to Visual System', order: 1 },
      { id: 'gd-adv-1-m2', title: 'Brand Book & Print/Web Handoff', order: 2 }
    ],
    lessons: [
      {
        id: 'gd-adv-1-l1', moduleId: 'gd-adv-1-m1', moduleTitle: 'Brand Strategy to Visual System', order: 1, type: 'article',
        title: 'Building Cohesive Brand Guidelines',
        content: 'A brand book documents primary/secondary logos, clear-space rules, hex/RGB/CMYK color codes, typography hierarchy, and photography mood.'
      },
      {
        id: 'gd-adv-1-l2', moduleId: 'gd-adv-1-m2', moduleTitle: 'Brand Book & Print/Web Handoff', order: 2, type: 'article',
        title: 'Client Handoff Folder Structure',
        content: 'Deliver organized folders: 01-Logos (SVG/PNG), 02-Colors-Fonts, 03-Social-Templates, and 04-Brand-Guidelines.pdf.'
      }
    ],
    exercises: [
      { id: 'gd-adv-1-ex1', title: 'Logo Do & Don’t Sheet', instructions: 'Create a 1-page specification showing clear space, minimum size, and 3 misuse examples to avoid.' }
    ],
    quizzes: [
      { q: 'Which color model is standard for commercial printing?', options: ['RGB', 'CMYK', 'HSL', 'Hex'], ans: 1 }
    ],
    project: { title: 'Full Brand Identity Case Study', description: 'Produce a complete brand kit for a fictional or local startup with guidelines and social templates.' },
    resourceLinks: [
      { title: 'Design Resources for Developers', url: 'https://github.com/bradtraversy/design-resources-for-developers' }
    ]
  },
  {
    id: 'gd-adv-2',
    skillId: 'graphic-design',
    skillName: 'Graphic Design',
    categoryId: 'graphic-design',
    title: 'Design Portfolio & Client Presentation',
    description: 'Curate case studies, present design rationale, and build a conversion-ready graphic design portfolio.',
    level: 'Advanced',
    order: 6,
    estimatedDuration: '4 hours',
    thumbnail: '📁',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'bradtraversy/design-resources-for-developers',
    sourceUrl: 'https://github.com/bradtraversy/design-resources-for-developers',
    license: 'MIT',
    learningObjectives: [
      'Structure 3–5 strong case studies showing problem, process, and outcome',
      'Present mockups clearly without overwhelming viewers',
      'Explain design decisions in business terms clients value'
    ],
    modules: [
      { id: 'gd-adv-2-m1', title: 'Case Study Storytelling', order: 1 },
      { id: 'gd-adv-2-m2', title: 'Portfolio Launch & Review', order: 2 }
    ],
    lessons: [
      {
        id: 'gd-adv-2-l1', moduleId: 'gd-adv-2-m1', moduleTitle: 'Case Study Storytelling', order: 1, type: 'article',
        title: 'Show Process, Not Just Final Pictures',
        content: 'Clients hire problem solvers. Briefly explain the client goal, target audience, 2–3 iterations, and how the final design improved clarity or engagement.'
      }
    ],
    exercises: [
      { id: 'gd-adv-2-ex1', title: 'Write a 200-Word Case Study', instructions: 'Draft a problem-process-result summary for your brand identity project.' }
    ],
    quizzes: [
      { q: 'What makes a graphic design portfolio persuasive to clients?', options: ['Uploading 50 unorganized images', '3–5 curated case studies explaining the problem and solution', 'Using tiny unreadable text', 'Hiding contact info'], ans: 1 }
    ],
    project: { title: '3-Project Design Portfolio', description: 'Assemble 3 polished case studies ready for Behance, Dribbble, or your personal site.' },
    resourceLinks: [
      { title: 'Design Inspiration & Mockup Resources', url: 'https://github.com/bradtraversy/design-resources-for-developers' }
    ]
  },

  // ══ 5. UI/UX DESIGN ═════════════════════════════════════════════════
  {
    id: 'ux-beg-1',
    skillId: 'ui-ux-design',
    skillName: 'UI/UX Design',
    categoryId: 'ui-ux-design',
    title: 'UX Fundamentals & User Psychology',
    description: 'Understand usability heuristics, mental models, information architecture, and core UX laws for digital products.',
    level: 'Beginner',
    order: 1,
    estimatedDuration: '4 hours',
    thumbnail: '📐',
    status: 'draft',
    needsEditorialReview: true,
    sourceAttribution: 'bradtraversy/design-resources-for-developers (Note: uxdesigncc/laws-of-ux was unreachable)',
    sourceUrl: 'https://github.com/bradtraversy/design-resources-for-developers',
    license: 'MIT',
    learningObjectives: [
      'Distinguish UI (visual surface) from UX (end-to-end user journey)',
      'Apply core usability principles: Hick’s Law, Fitts’s Law, and Jakob’s Law',
      'Spot friction points in sign-up and checkout flows'
    ],
    modules: [
      { id: 'ux-beg-1-m1', title: 'Core UX Principles', order: 1 },
      { id: 'ux-beg-1-m2', title: 'User Flows & Information Architecture', order: 2 }
    ],
    lessons: [
      {
        id: 'ux-beg-1-l1', moduleId: 'ux-beg-1-m1', moduleTitle: 'Core UX Principles', order: 1, type: 'article',
        title: 'Hick’s Law, Fitts’s Law & Clear Feedback',
        content: 'Hick’s Law: fewer, clearer choices speed up decisions. Fitts’s Law: important buttons (like "Enroll Free") should be large enough (44×44px+ on mobile) and easy to reach.'
      },
      {
        id: 'ux-beg-1-l2', moduleId: 'ux-beg-1-m2', moduleTitle: 'User Flows & Information Architecture', order: 2, type: 'article',
        title: 'Mapping Happy Paths and Error States',
        content: 'Design not only the ideal screen, but also empty states, loading skeletons, and clear, polite error messages that tell users how to recover.'
      }
    ],
    exercises: [
      { id: 'ux-beg-1-ex1', title: 'Heuristic Critique', instructions: 'Review any app login screen and list 3 usability strengths and 2 friction points.' }
    ],
    quizzes: [
      { q: 'What does Hick’s Law state?', options: ['More choices always increase satisfaction', 'Decision time increases with the number and complexity of choices', 'Buttons should be 8px wide', 'Colors do not affect UX'], ans: 1 }
    ],
    project: { title: 'Onboarding User Flow Map', description: 'Diagram a 5-step mobile onboarding flow including error and empty states.' },
    resourceLinks: [
      { title: 'Design & UX Resources (MIT)', url: 'https://github.com/bradtraversy/design-resources-for-developers' },
      { title: 'Awesome Lists Directory', url: 'https://github.com/sindresorhus/awesome' }
    ]
  },
  {
    id: 'ux-beg-2',
    skillId: 'ui-ux-design',
    skillName: 'UI/UX Design',
    categoryId: 'ui-ux-design',
    title: 'User Research & Wireframing Basics',
    description: 'Conduct lightweight user interviews, write problem statements, and sketch low-fidelity wireframes.',
    level: 'Beginner',
    order: 2,
    estimatedDuration: '4 hours',
    thumbnail: '📝',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'bradtraversy/design-resources-for-developers',
    sourceUrl: 'https://github.com/bradtraversy/design-resources-for-developers',
    license: 'MIT',
    learningObjectives: [
      'Write unbiased user interview questions',
      'Synthesize findings into user personas and jobs-to-be-done',
      'Sketch low-fidelity wireframes before choosing colors or fonts'
    ],
    modules: [
      { id: 'ux-beg-2-m1', title: 'User Interviews & Problem Statements', order: 1 },
      { id: 'ux-beg-2-m2', title: 'Low-Fidelity Wireframing', order: 2 }
    ],
    lessons: [
      {
        id: 'ux-beg-2-l1', moduleId: 'ux-beg-2-m1', moduleTitle: 'User Interviews & Problem Statements', order: 1, type: 'article',
        title: 'Ask About Past Behavior, Not Hypothetical Futures',
        content: 'Instead of asking "Would you use this?", ask "Tell me about the last time you tried to learn a skill online. Where did you get stuck?"'
      },
      {
        id: 'ux-beg-2-l2', moduleId: 'ux-beg-2-m2', moduleTitle: 'Low-Fidelity Wireframing', order: 2, type: 'article',
        title: 'Why Grayscale Wireframes Save Hours',
        content: 'Wireframes test layout, hierarchy, and content order without distracting stakeholders with colors or stock photos.'
      }
    ],
    exercises: [
      { id: 'ux-beg-2-ex1', title: '5 Interview Questions', instructions: 'Write 5 open-ended, non-leading questions for first-time online learners.' }
    ],
    quizzes: [
      { q: 'Why start with low-fidelity grayscale wireframes?', options: ['To test layout and user flow quickly before visual polish', 'Because Figma lacks color', 'To skip user research', 'To export video'], ans: 0 }
    ],
    project: { title: '3-Screen Mobile Wireframe Set', description: 'Sketch low-fidelity wireframes for Home, Search Results, and Course Detail screens.' },
    resourceLinks: [
      { title: 'UI/UX Wireframing & Inspiration Tools', url: 'https://github.com/bradtraversy/design-resources-for-developers' }
    ]
  },
  {
    id: 'ux-int-1',
    skillId: 'ui-ux-design',
    skillName: 'UI/UX Design',
    categoryId: 'ui-ux-design',
    title: 'Figma Essentials: Auto Layout & Components',
    description: 'Design responsive screens in Figma using frames, constraints, Auto Layout, reusable components, and variants.',
    level: 'Intermediate',
    order: 3,
    estimatedDuration: '5.5 hours',
    thumbnail: '🎛️',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'bradtraversy/design-resources-for-developers',
    sourceUrl: 'https://github.com/bradtraversy/design-resources-for-developers',
    license: 'MIT',
    learningObjectives: [
      'Build responsive cards and navbars with Figma Auto Layout',
      'Create reusable Button and Input components with hover/disabled variants',
      'Organize styles for typography and color tokens'
    ],
    modules: [
      { id: 'ux-int-1-m1', title: 'Auto Layout & Responsive Frames', order: 1 },
      { id: 'ux-int-1-m2', title: 'Components & Variants', order: 2 }
    ],
    lessons: [
      {
        id: 'ux-int-1-l1', moduleId: 'ux-int-1-m1', moduleTitle: 'Auto Layout & Responsive Frames', order: 1, type: 'article',
        title: 'Thinking Like Flexbox with Figma Auto Layout',
        content: 'Auto Layout mirrors CSS Flexbox: set direction (horizontal/vertical), gap, padding, and Hug vs Fill container sizing so cards resize cleanly when text changes.'
      }
    ],
    exercises: [
      { id: 'ux-int-1-ex1', title: 'Responsive Course Card Component', instructions: 'Design a course card in Figma with Fill-container title, badge, and primary CTA button.' }
    ],
    quizzes: [
      { q: 'Which Figma feature mirrors CSS Flexbox spacing and wrapping?', options: ['Drop Shadow', 'Auto Layout', 'Slice Tool', 'Vector Flatten'], ans: 1 }
    ],
    project: { title: 'Component Library Starter', description: 'Create a mini Figma UI kit with Buttons, Inputs, Badges, and Course Cards.' },
    resourceLinks: [
      { title: 'UI Libraries & Figma Resources', url: 'https://github.com/bradtraversy/design-resources-for-developers' }
    ]
  },
  {
    id: 'ux-int-2',
    skillId: 'ui-ux-design',
    skillName: 'UI/UX Design',
    categoryId: 'ui-ux-design',
    title: 'Interactive Prototyping & Usability Testing',
    description: 'Connect screens into clickable prototypes, run 5-user usability tests, and turn observations into design fixes.',
    level: 'Intermediate',
    order: 4,
    estimatedDuration: '4.5 hours',
    thumbnail: '🧪',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'bradtraversy/design-resources-for-developers',
    sourceUrl: 'https://github.com/bradtraversy/design-resources-for-developers',
    license: 'MIT',
    learningObjectives: [
      'Build clickable task flows in Figma Prototype mode',
      'Write realistic usability test tasks without giving away answers',
      'Prioritize usability bugs by severity and frequency'
    ],
    modules: [
      { id: 'ux-int-2-m1', title: 'Clickable Prototypes', order: 1 },
      { id: 'ux-int-2-m2', title: 'Running 5-User Usability Tests', order: 2 }
    ],
    lessons: [
      {
        id: 'ux-int-2-l1', moduleId: 'ux-int-2-m2', moduleTitle: 'Running 5-User Usability Tests', order: 1, type: 'article',
        title: 'Observe Without Leading the Tester',
        content: 'Give a realistic goal ("Find a free Python course and enroll") and stay silent while watching where the tester hesitates or taps the wrong element.'
      }
    ],
    exercises: [
      { id: 'ux-int-2-ex1', title: '3-Task Usability Script', instructions: 'Write 3 scenario-based tasks and success metrics for testing a learning dashboard.' }
    ],
    quizzes: [
      { q: 'What should you do when a usability test participant pauses in confusion?', options: ['Click the button for them', 'Observe and ask what they expected to happen', 'End the test immediately', 'Argue with them'], ans: 1 }
    ],
    project: { title: 'Tested Clickable Prototype', description: 'Run 3–5 quick tests on a prototype and document 3 concrete UI improvements.' },
    resourceLinks: [
      { title: 'UX Testing & Design Resources', url: 'https://github.com/bradtraversy/design-resources-for-developers' }
    ]
  },
  {
    id: 'ux-adv-1',
    skillId: 'ui-ux-design',
    skillName: 'UI/UX Design',
    categoryId: 'ui-ux-design',
    title: 'Scalable Design Systems & Accessibility',
    description: 'Architect design tokens, multi-state component specs, WCAG AA/AAA accessibility, and developer handoff.',
    level: 'Advanced',
    order: 5,
    estimatedDuration: '6 hours',
    thumbnail: '🏛️',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'bradtraversy/design-resources-for-developers',
    sourceUrl: 'https://github.com/bradtraversy/design-resources-for-developers',
    license: 'MIT',
    learningObjectives: [
      'Define semantic design tokens (surface, text-primary, action-primary)',
      'Audit designs for keyboard focus states, contrast, and screen-reader labels',
      'Document spacing, states, and edge cases for engineers'
    ],
    modules: [
      { id: 'ux-adv-1-m1', title: 'Design Tokens & Governance', order: 1 },
      { id: 'ux-adv-1-m2', title: 'Accessibility & Dev Handoff', order: 2 }
    ],
    lessons: [
      {
        id: 'ux-adv-1-l1', moduleId: 'ux-adv-1-m1', moduleTitle: 'Design Tokens & Governance', order: 1, type: 'article',
        title: 'Semantic Tokens vs Raw Hex Values',
        content: 'Name tokens by purpose (--color-action-primary) rather than appearance (--pink-500) so themes and accessibility updates propagate across every screen.'
      }
    ],
    exercises: [
      { id: 'ux-adv-1-ex1', title: 'Token Naming Table', instructions: 'Map 8 raw color hex codes into semantic UI tokens for light and dark surfaces.' }
    ],
    quizzes: [
      { q: 'Why use semantic design tokens like --text-primary?', options: ['They make theming and accessibility updates consistent', 'They replace HTML', 'They compress PNGs', 'They disable CSS'], ans: 0 }
    ],
    project: { title: 'Mini Design System Spec', description: 'Deliver tokens, 6 accessible multi-state components, and dev handoff notes.' },
    resourceLinks: [
      { title: 'Design Systems & Accessibility Resources', url: 'https://github.com/bradtraversy/design-resources-for-developers' }
    ]
  },
  {
    id: 'ux-adv-2',
    skillId: 'ui-ux-design',
    skillName: 'UI/UX Design',
    categoryId: 'ui-ux-design',
    title: 'End-to-End UX Case Study & Portfolio',
    description: 'Synthesize research, wireframes, usability findings, and measurable outcomes into a senior-level UX portfolio.',
    level: 'Advanced',
    order: 6,
    estimatedDuration: '5 hours',
    thumbnail: '💼',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'bradtraversy/design-resources-for-developers',
    sourceUrl: 'https://github.com/bradtraversy/design-resources-for-developers',
    license: 'MIT',
    learningObjectives: [
      'Structure UX case studies around problem, insights, trade-offs, and impact',
      'Present responsive desktop + mobile flows cleanly',
      'Prepare for whiteboard and portfolio walkthrough interviews'
    ],
    modules: [
      { id: 'ux-adv-2-m1', title: 'Portfolio Architecture', order: 1 },
      { id: 'ux-adv-2-m2', title: 'Case Study Walkthroughs', order: 2 }
    ],
    lessons: [
      {
        id: 'ux-adv-2-l1', moduleId: 'ux-adv-2-m1', moduleTitle: 'Portfolio Architecture', order: 1, type: 'article',
        title: 'Highlighting Trade-Offs and Iteration',
        content: 'Hiring managers look for why you chose Solution B over Solution A based on user evidence and technical constraints.'
      }
    ],
    exercises: [
      { id: 'ux-adv-2-ex1', title: 'Case Study Outline', instructions: 'Outline a 6-section UX case study for an educational mobile/web redesign.' }
    ],
    quizzes: [
      { q: 'What distinguishes a strong UX case study?', options: ['Only final Dribbble shots', 'Clear problem framing, research insights, trade-offs, and results', '200-word lorem ipsum', 'Zero user testing'], ans: 1 }
    ],
    project: { title: 'Capstone UX Portfolio Case Study', description: 'Publish a full case study with research summary, wireframes, prototype, and iteration results.' },
    resourceLinks: [
      { title: 'Design Resources for Developers', url: 'https://github.com/bradtraversy/design-resources-for-developers' }
    ]
  },

  // ══ 8. VIDEO EDITING ═══════════════════════════════════════════════
  {
    id: 'vid-beg-1',
    skillId: 'video-editing',
    skillName: 'Video Editing',
    categoryId: 'video-editing',
    title: 'Video Editing Fundamentals: Storytelling, Cuts & Rhythm',
    description: 'Learn visual storytelling, timeline basics, J-cuts/L-cuts, pacing, and clean transitions for engaging videos.',
    level: 'Beginner',
    order: 1,
    estimatedDuration: '4 hours',
    thumbnail: '🎬',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'krzemienski/awesome-video',
    sourceUrl: 'https://github.com/krzemienski/awesome-video',
    license: 'CC0-1.0',
    learningObjectives: [
      'Organize raw clips, audio, and B-roll before editing',
      'Use clean straight cuts, J-cuts, and L-cuts instead of distracting transitions',
      'Pace edits to keep viewer attention from the first 3 seconds'
    ],
    modules: [
      { id: 'vid-beg-1-m1', title: 'Story Structure & Timeline Basics', order: 1 },
      { id: 'vid-beg-1-m2', title: 'Cuts, Pacing & B-Roll', order: 2 }
    ],
    lessons: [
      {
        id: 'vid-beg-1-l1', moduleId: 'vid-beg-1-m1', moduleTitle: 'Story Structure & Timeline Basics', order: 1, type: 'article',
        title: 'The 3-Act Edit: Hook, Value, Resolution',
        content: 'Open with a visual or verbal hook in the first 3 seconds, remove dead air and filler pauses (A-roll cleanup), and layer B-roll to illustrate every key point.'
      },
      {
        id: 'vid-beg-1-l2', moduleId: 'vid-beg-1-m2', moduleTitle: 'Cuts, Pacing & B-Roll', order: 2, type: 'article',
        title: 'J-Cuts and L-Cuts for Smooth Flow',
        content: 'In a J-cut, audio from the next clip starts 0.5–1 second before the video cuts. It makes transitions feel natural without flashy effects.'
      }
    ],
    exercises: [
      { id: 'vid-beg-1-ex1', title: '60-Second Tight Cut', instructions: 'Trim a 2-minute talking-head clip down to 60 seconds by removing pauses and adding 3 B-roll cutaways.' }
    ],
    quizzes: [
      { q: 'What is a J-cut in video editing?', options: ['Rotating video 90 degrees', 'Bringing in the next clip’s audio before its video appears', 'Exporting at 240p', 'Adding 5 flash transitions'], ans: 1 }
    ],
    project: { title: '60-Second Skill Explainer Video', description: 'Edit a crisp 60-second tutorial with hook, clean cuts, and B-roll.' },
    resourceLinks: [
      { title: 'Awesome Video Resources (CC0-1.0)', url: 'https://github.com/krzemienski/awesome-video' }
    ]
  },
  {
    id: 'vid-beg-2',
    skillId: 'video-editing',
    skillName: 'Video Editing',
    categoryId: 'video-editing',
    title: 'Audio Cleanup, Music & Subtitles (CapCut / OpenShot)',
    description: 'Balance voice levels, reduce background noise, add readable captions/subtitles, and mix music cleanly.',
    level: 'Beginner',
    order: 2,
    estimatedDuration: '3.5 hours',
    thumbnail: '🎙️',
    status: 'draft',
    needsEditorialReview: true,
    sourceAttribution: 'OpenShot/openshot-qt; krzemienski/awesome-video',
    sourceUrl: 'https://github.com/OpenShot/openshot-qt',
    license: 'GPL (External tool link) / CC0-1.0',
    learningObjectives: [
      'Level dialogue (-12 dB to -6 dB) and duck background music (-22 dB to -18 dB)',
      'Generate and proofread high-contrast subtitles',
      'Export crisp 1080p MP4 files with AAC audio'
    ],
    modules: [
      { id: 'vid-beg-2-m1', title: 'Dialogue Clarity & Audio Ducking', order: 1 },
      { id: 'vid-beg-2-m2', title: 'Subtitles & Accessibility', order: 2 }
    ],
    lessons: [
      {
        id: 'vid-beg-2-l1', moduleId: 'vid-beg-2-m1', moduleTitle: 'Dialogue Clarity & Audio Ducking', order: 1, type: 'article',
        title: 'Viewers Forgive Soft Video, Not Bad Audio',
        content: 'Keep spoken voice clear and dominant. Lower background music under speech (audio ducking) so viewers never strain to hear instructions.'
      }
    ],
    exercises: [
      { id: 'vid-beg-2-ex1', title: 'Mix Voice + Background Track', instructions: 'Edit a 30-second voiceover with a music bed ducked 18 dB below speech and add accurate captions.' }
    ],
    quizzes: [
      { q: 'Why should background music be lowered during speech?', options: ['To increase file size', 'To keep dialogue clear and intelligible', 'To remove subtitles', 'To change frame rate'], ans: 1 }
    ],
    project: { title: 'Captioned Tutorial Clip', description: 'Produce a 45-second subtitled clip with balanced voice and music levels.' },
    resourceLinks: [
      { title: 'OpenShot Video Editor', url: 'https://github.com/OpenShot/openshot-qt' },
      { title: 'Awesome Video', url: 'https://github.com/krzemienski/awesome-video' }
    ]
  },
  {
    id: 'vid-int-1',
    skillId: 'video-editing',
    skillName: 'Video Editing',
    categoryId: 'video-editing',
    title: 'Short-Form Content Editing (Reels, Shorts & TikTok)',
    description: 'Master 9:16 vertical framing, pattern interrupts, dynamic captions, and retention editing for short-form video.',
    level: 'Intermediate',
    order: 3,
    estimatedDuration: '4.5 hours',
    thumbnail: '📲',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'krzemienski/awesome-video',
    sourceUrl: 'https://github.com/krzemienski/awesome-video',
    license: 'CC0-1.0',
    learningObjectives: [
      'Frame 1080×1920 vertical videos within platform safe zones',
      'Use subtle punch-in zooms and B-roll every 3–5 seconds to sustain retention',
      'Time captions and sound effects without visual overload'
    ],
    modules: [
      { id: 'vid-int-1-m1', title: 'Vertical Framing & Safe Zones', order: 1 },
      { id: 'vid-int-1-m2', title: 'Retention Pacing & Captions', order: 2 }
    ],
    lessons: [
      {
        id: 'vid-int-1-l1', moduleId: 'vid-int-1-m1', moduleTitle: 'Vertical Framing & Safe Zones', order: 1, type: 'article',
        title: 'Keeping Text Out of UI Overlays',
        content: 'Keep captions and key graphics in the middle 65% of a 9:16 frame so right-side like buttons and bottom descriptions never cover them.'
      }
    ],
    exercises: [
      { id: 'vid-int-1-ex1', title: 'Vertical Cutdown', instructions: 'Convert a 16:9 horizontal clip into a 9:16 vertical short with centered reframing and safe-zone captions.' }
    ],
    quizzes: [
      { q: 'What is the standard resolution for vertical Shorts/Reels?', options: ['1920×1080', '1080×1920', '800×600', '1280×720'], ans: 1 }
    ],
    project: { title: '30-Second Educational Short', description: 'Create a high-retention vertical tutorial clip with hook text, punch-ins, and clean captions.' },
    resourceLinks: [
      { title: 'Awesome Video (CC0-1.0)', url: 'https://github.com/krzemienski/awesome-video' }
    ]
  },
  {
    id: 'vid-int-2',
    skillId: 'video-editing',
    skillName: 'Video Editing',
    categoryId: 'video-editing',
    title: 'Color Correction, LUTs & Premiere/OpenShot Workflows',
    description: 'Balance exposure and white balance, match multi-camera shots, apply subtle color grading, and use proxy editing.',
    level: 'Intermediate',
    order: 4,
    estimatedDuration: '5 hours',
    thumbnail: '🌈',
    status: 'draft',
    needsEditorialReview: true,
    sourceAttribution: 'krzemienski/awesome-video; OpenShot/openshot-qt',
    sourceUrl: 'https://github.com/krzemienski/awesome-video',
    license: 'CC0-1.0 / GPL external link',
    learningObjectives: [
      'Correct exposure and white balance before creative grading',
      'Read basic luminance waveforms/histograms to avoid clipped highlights',
      'Use proxy files to edit 4K footage smoothly on modest laptops'
    ],
    modules: [
      { id: 'vid-int-2-m1', title: 'Color Correction vs Color Grading', order: 1 },
      { id: 'vid-int-2-m2', title: 'Proxy Workflows & Multi-Clip Matching', order: 2 }
    ],
    lessons: [
      {
        id: 'vid-int-2-l1', moduleId: 'vid-int-2-m1', moduleTitle: 'Color Correction vs Color Grading', order: 1, type: 'article',
        title: 'Fix Exposure and White Balance First',
        content: 'Color correction makes all shots look natural and consistent; color grading adds mood afterward. Always protect skin tones first.'
      }
    ],
    exercises: [
      { id: 'vid-int-2-ex1', title: 'Match Two Shots', instructions: 'Adjust temperature and contrast on a warm indoor clip and a cool clip so they match seamlessly.' }
    ],
    quizzes: [
      { q: 'Which step comes first: color correction or creative color grading?', options: ['Creative grading', 'Color correction (exposure & white balance)', 'Adding stickers', 'Exporting MP3'], ans: 1 }
    ],
    project: { title: 'Matched 3-Shot Mini Documentary', description: 'Edit and color-match 3 different lighting clips into one cohesive 1-minute sequence.' },
    resourceLinks: [
      { title: 'Awesome Video Resources', url: 'https://github.com/krzemienski/awesome-video' }
    ]
  },
  {
    id: 'vid-adv-1',
    skillId: 'video-editing',
    skillName: 'Video Editing',
    categoryId: 'video-editing',
    title: 'FFmpeg & Automated Video Processing',
    description: 'Automate transcoding, compression, thumbnail extraction, and aspect-ratio conversion with FFmpeg.',
    level: 'Advanced',
    order: 5,
    estimatedDuration: '5.5 hours',
    thumbnail: '⚡',
    status: 'draft',
    needsEditorialReview: true,
    sourceAttribution: 'FFmpeg/FFmpeg (LGPL/GPL external docs); krzemienski/awesome-video',
    sourceUrl: 'https://github.com/FFmpeg/FFmpeg',
    license: 'GPL/LGPL (External link + CLI documentation)',
    learningObjectives: [
      'Compress large recordings into fast-streaming H.264/WebM MP4s',
      'Extract audio tracks, thumbnails, and trimmed segments from the CLI',
      'Batch-process course videos consistently'
    ],
    modules: [
      { id: 'vid-adv-1-m1', title: 'FFmpeg Core CLI Patterns', order: 1 },
      { id: 'vid-adv-1-m2', title: 'Batch Compression & Web Delivery', order: 2 }
    ],
    lessons: [
      {
        id: 'vid-adv-1-l1', moduleId: 'vid-adv-1-m1', moduleTitle: 'FFmpeg Core CLI Patterns', order: 1, type: 'article',
        title: 'Web-Ready Video Compression with CRF',
        content: 'Using Constant Rate Factor (e.g., -c:v libx264 -crf 23 -movflags +faststart) shrinks file sizes dramatically while keeping fast progressive web playback.'
      }
    ],
    exercises: [
      { id: 'vid-adv-1-ex1', title: 'Write a Safe FFmpeg Command', instructions: 'Write an FFmpeg command that trims 00:05–00:35, scales to 1080p, and enables +faststart.' }
    ],
    quizzes: [
      { q: 'What does -movflags +faststart do for web MP4 videos?', options: ['Doubles file size', 'Moves metadata to the front so playback starts immediately', 'Removes audio', 'Adds watermark'], ans: 1 }
    ],
    project: { title: 'Course Video Optimization Pipeline', description: 'Document a repeatable workflow to compress, extract thumbnails, and normalize audio for online courses.' },
    resourceLinks: [
      { title: 'FFmpeg Official Repository', url: 'https://github.com/FFmpeg/FFmpeg' }
    ]
  },
  {
    id: 'vid-adv-2',
    skillId: 'video-editing',
    skillName: 'Video Editing',
    categoryId: 'video-editing',
    title: 'YouTube Long-Form & Client Post-Production',
    description: 'Manage multi-track timelines, motion graphics, client revision rounds, and final broadcast/web delivery.',
    level: 'Advanced',
    order: 6,
    estimatedDuration: '5 hours',
    thumbnail: '🎞️',
    status: 'draft',
    needsEditorialReview: false,
    sourceAttribution: 'krzemienski/awesome-video',
    sourceUrl: 'https://github.com/krzemienski/awesome-video',
    license: 'CC0-1.0',
    learningObjectives: [
      'Structure 8–15 minute educational videos with chapters and visual payoffs',
      'Run timecoded client review rounds cleanly',
      'Archive project files and fonts for future updates'
    ],
    modules: [
      { id: 'vid-adv-2-m1', title: 'Long-Form Retention & Motion', order: 1 },
      { id: 'vid-adv-2-m2', title: 'Client Revisions & Delivery', order: 2 }
    ],
    lessons: [
      {
        id: 'vid-adv-2-l1', moduleId: 'vid-adv-2-m2', moduleTitle: 'Client Revisions & Delivery', order: 1, type: 'article',
        title: 'Managing Timecoded Feedback Without Chaos',
        content: 'Collect all revision notes in a single timestamped list (e.g., 01:12 — swap B-roll) before rendering v2, rather than doing piecemeal re-exports.'
      }
    ],
    exercises: [
      { id: 'vid-adv-2-ex1', title: 'Post-Production Delivery Checklist', instructions: 'Create a 10-point QC checklist covering audio peaks, captions, lower thirds, and export settings.' }
    ],
    quizzes: [
      { q: 'How should client video revisions be collected?', options: ['Random voice notes one by one', 'Consolidated timecoded list per revision round', 'Without timestamps', 'After deleting source files'], ans: 1 }
    ],
    project: { title: 'Long-Form Course Episode Edit', description: 'Plan and edit a 5-minute multi-chapter educational video with intro, lower thirds, and clean audio.' },
    resourceLinks: [
      { title: 'Awesome Video Resources', url: 'https://github.com/krzemienski/awesome-video' }
    ]
  }
];
