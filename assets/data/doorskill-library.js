import { TECH_COURSES } from './library-tech.js';
import { CREATIVE_COURSES } from './library-creative.js';
import { GROWTH_COURSES } from './library-growth.js';

export const LIBRARY_SKILLS = [
  { id: 'ai-engineering', name: 'AI & AI Engineering', icon: '🤖', categoryId: 'ai-engineering', description: 'AI fundamentals, generative AI, ChatGPT, Gemini, prompt engineering, AI automation, AI agents, and APIs.' },
  { id: 'web-development', name: 'Web Development', icon: '🌐', categoryId: 'web-development', description: 'HTML, CSS, JavaScript, responsive design, Git, GitHub, React, backend APIs, databases, and deployment.' },
  { id: 'python-programming', name: 'Python Programming', icon: '🐍', categoryId: 'python-programming', description: 'Python fundamentals, variables, conditions, loops, functions, data structures, OOP, automation, and APIs.' },
  { id: 'graphic-design', name: 'Graphic Design', icon: '🎨', categoryId: 'graphic-design', description: 'Design fundamentals, typography, colors, layouts, Canva, GIMP/Photoshop, Inkscape/Illustrator, and branding.' },
  { id: 'ui-ux-design', name: 'UI/UX Design', icon: '📐', categoryId: 'ui-ux-design', description: 'UX fundamentals, user research, wireframes, Figma, prototypes, design systems, and usability testing.' },
  { id: 'digital-marketing', name: 'Digital Marketing', icon: '📣', categoryId: 'digital-marketing', description: 'Marketing fundamentals, SEO, keyword research, content, social media, Google Ads, analytics, and email.' },
  { id: 'freelancing', name: 'Freelancing & Online Earning', icon: '💼', categoryId: 'freelancing', description: 'Freelancing fundamentals, Fiverr, Upwork, portfolios, proposals, client communication, pricing, and remote work.' },
  { id: 'video-editing', name: 'Video Editing', icon: '🎬', categoryId: 'video-editing', description: 'Storytelling, cuts, transitions, audio, subtitles, CapCut, OpenShot/Premiere Pro, color correction, and shorts.' },
  { id: 'business-entrepreneurship', name: 'Business & Entrepreneurship', icon: '🚀', categoryId: 'business-entrepreneurship', description: 'Business planning, market research, customer acquisition, sales, branding, budgeting, and growth.' },
  { id: 'english-communication', name: 'English & Communication', icon: '🗣️', categoryId: 'english-communication', description: 'Grammar, vocabulary, speaking, listening, pronunciation, writing, presentations, and interviews.' }
];

export const LIBRARY_COURSES = [
  ...TECH_COURSES,
  ...CREATIVE_COURSES,
  ...GROWTH_COURSES
];

export const LIBRARY_SOURCES = [
  // 1. AI & AI Engineering
  { repo: 'microsoft/AI-For-Beginners', url: 'https://github.com/microsoft/AI-For-Beginners', accessible: true, license: 'MIT', skills: ['ai-engineering'], importMode: 'adapted_curriculum' },
  { repo: 'microsoft/generative-ai-for-beginners', url: 'https://github.com/microsoft/generative-ai-for-beginners', accessible: true, license: 'MIT', skills: ['ai-engineering'], importMode: 'adapted_curriculum' },
  { repo: 'dair-ai/Prompt-Engineering-Guide', url: 'https://github.com/dair-ai/Prompt-Engineering-Guide', accessible: true, license: 'MIT', skills: ['ai-engineering'], importMode: 'adapted_curriculum' },
  { repo: 'AMAI-GmbH/AI-Expert-Roadmap', url: 'https://github.com/AMAI-GmbH/AI-Expert-Roadmap', accessible: true, license: 'MIT', skills: ['ai-engineering'], importMode: 'links_only' },
  // 2. Web Development
  { repo: 'microsoft/Web-Dev-For-Beginners', url: 'https://github.com/microsoft/Web-Dev-For-Beginners', accessible: true, license: 'MIT', skills: ['web-development'], importMode: 'adapted_curriculum' },
  { repo: 'TheOdinProject/curriculum', url: 'https://github.com/TheOdinProject/curriculum', accessible: true, license: 'No root LICENSE (Curated links only)', skills: ['web-development'], importMode: 'links_only' },
  { repo: 'freeCodeCamp/freeCodeCamp', url: 'https://github.com/freeCodeCamp/freeCodeCamp', accessible: true, license: 'BSD-3-Clause', skills: ['web-development'], importMode: 'adapted_curriculum' },
  { repo: 'kamranahmedse/developer-roadmap', url: 'https://github.com/kamranahmedse/developer-roadmap', accessible: true, license: 'No root LICENSE (Curated links only)', skills: ['web-development'], importMode: 'links_only' },
  // 3. Python Programming
  { repo: 'Asabeneh/30-Days-Of-Python', url: 'https://github.com/Asabeneh/30-Days-Of-Python', accessible: true, license: 'No root LICENSE (Educational attribution)', skills: ['python-programming'], importMode: 'adapted_curriculum' },
  { repo: 'trekhleb/learn-python', url: 'https://github.com/trekhleb/learn-python', accessible: true, license: 'MIT', skills: ['python-programming'], importMode: 'adapted_curriculum' },
  { repo: 'zhiwehu/Python-programming-exercises', url: 'https://github.com/zhiwehu/Python-programming-exercises', accessible: true, license: 'No root LICENSE (Curated links only)', skills: ['python-programming'], importMode: 'links_only' },
  // 4. Graphic Design
  { repo: 'GiveBack2People/designresources', url: 'https://github.com/GiveBack2People/designresources', accessible: true, license: 'MIT', skills: ['graphic-design'], importMode: 'adapted_curriculum' },
  { repo: 'gztchan/awesome-design', url: 'https://github.com/gztchan/awesome-design', accessible: true, license: 'No root LICENSE (Curated links only)', skills: ['graphic-design'], importMode: 'links_only' },
  { repo: 'sdogruyol/awesome-graphic-design', url: 'https://github.com/sdogruyol/awesome-graphic-design', accessible: false, license: 'Repository not found (404)', skills: ['graphic-design'], importMode: 'unavailable' },
  // 5. UI/UX Design
  { repo: 'togiberlin/ui-ux-designer-roadmap', url: 'https://github.com/togiberlin/ui-ux-designer-roadmap', accessible: true, license: 'MIT', skills: ['ui-ux-design'], importMode: 'adapted_curriculum' },
  { repo: 'emmabostian/design-systems-for-developers', url: 'https://github.com/emmabostian/design-systems-for-developers', accessible: false, license: 'Repository not found (404)', skills: ['ui-ux-design'], importMode: 'unavailable' },
  { repo: 'coodict/awesome-design', url: 'https://github.com/coodict/awesome-design', accessible: false, license: 'Repository not found (404)', skills: ['ui-ux-design'], importMode: 'unavailable' },
  // 6. Digital Marketing
  { repo: 'marketingtoolslist/marketing-roadmap', url: 'https://github.com/marketingtoolslist/marketing-roadmap', accessible: true, license: 'No root LICENSE (Curated links only)', skills: ['digital-marketing'], importMode: 'links_only' },
  { repo: 'coreyhaines31/marketingskills', url: 'https://github.com/coreyhaines31/marketingskills', accessible: true, license: 'MIT', skills: ['digital-marketing'], importMode: 'adapted_curriculum' },
  { repo: 'drafter-dev/startup-marketing-checklist', url: 'https://github.com/drafter-dev/startup-marketing-checklist', accessible: false, license: 'Repository not found (404)', skills: ['digital-marketing'], importMode: 'unavailable' },
  // 7. Freelancing & Online Earning
  { repo: 'gauravmak/awesome-freelancing', url: 'https://github.com/gauravmak/awesome-freelancing', accessible: true, license: 'CC0-1.0', skills: ['freelancing'], importMode: 'adapted_curriculum' },
  { repo: 'digital-marketing-engineer/awesome-freelance-developer-resources', url: 'https://github.com/digital-marketing-engineer/awesome-freelance-developer-resources', accessible: true, license: 'CC0-1.0', skills: ['freelancing'], importMode: 'adapted_curriculum' },
  { repo: 'lukasz-madon/awesome-remote-job', url: 'https://github.com/lukasz-madon/awesome-remote-job', accessible: true, license: 'No root LICENSE (Curated links only)', skills: ['freelancing'], importMode: 'links_only' },
  // 8. Video Editing
  { repo: 'krishnadey30/Awesome-Video-Editing', url: 'https://github.com/krishnadey30/Awesome-Video-Editing', accessible: false, license: 'Repository not found (404)', skills: ['video-editing'], importMode: 'unavailable' },
  { repo: 'Anil-matcha/ai-creator-academy', url: 'https://github.com/Anil-matcha/ai-creator-academy', accessible: true, license: 'MIT', skills: ['video-editing'], importMode: 'adapted_curriculum' },
  { repo: 'leandromoreira/digital_video_introduction', url: 'https://github.com/leandromoreira/digital_video_introduction', accessible: true, license: 'BSD-3-Clause', skills: ['video-editing'], importMode: 'adapted_curriculum' },
  // 9. Business & Entrepreneurship
  { repo: 'SunitRoy2703/awesome-entrepreneur', url: 'https://github.com/SunitRoy2703/awesome-entrepreneur', accessible: true, license: 'Custom / See LICENSE', skills: ['business-entrepreneurship'], importMode: 'links_only' },
  { repo: 'KrishMunot/awesome-startup', url: 'https://github.com/KrishMunot/awesome-startup', accessible: true, license: 'MIT', skills: ['business-entrepreneurship'], importMode: 'adapted_curriculum' },
  { repo: 'kuchin/awesome-ceo', url: 'https://github.com/kuchin/awesome-ceo', accessible: true, license: 'CC0-1.0', skills: ['business-entrepreneurship'], importMode: 'adapted_curriculum' },
  // 10. English & Communication
  { repo: 'EbookFoundation/free-programming-books', url: 'https://github.com/EbookFoundation/free-programming-books', accessible: true, license: 'Custom / CC-BY-SA', skills: ['english-communication'], importMode: 'links_only' },
  { repo: 'yangshun/tech-interview-handbook', url: 'https://github.com/yangshun/tech-interview-handbook', accessible: true, license: 'MIT', skills: ['english-communication'], importMode: 'adapted_curriculum' },
  { repo: 'matteofigus/awesome-speaking', url: 'https://github.com/matteofigus/awesome-speaking', accessible: true, license: 'MIT', skills: ['english-communication'], importMode: 'adapted_curriculum' }
];

export function getLibraryStats() {
  const modules = LIBRARY_COURSES.reduce((acc, c) => acc + (c.modules?.length || 0), 0);
  const lessons = LIBRARY_COURSES.reduce((acc, c) => acc + (c.lessons?.length || 0), 0);
  const exercises = LIBRARY_COURSES.reduce((acc, c) => acc + (c.exercises?.length || 0), 0);
  const quizzes = LIBRARY_COURSES.reduce((acc, c) => acc + (c.quizzes?.length || 0), 0);
  const projects = LIBRARY_COURSES.filter(c => Boolean(c.project)).length;
  const needsReview = LIBRARY_COURSES.filter(c => c.needsEditorialReview).length;
  return {
    skills: LIBRARY_SKILLS.length,
    courses: LIBRARY_COURSES.length,
    modules,
    lessons,
    exercises,
    quizzes,
    projects,
    needsReview
  };
}
