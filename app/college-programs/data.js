/** College Program content — mockup copy + UC-PAL Word doc */

export const collegeHero = {
  title: "Empowering students through Industry-Ready skills",
  titleLines: ["Empowering students through", "Industry-Ready skills"],
  subtitle:
    "UrbanCode helps college students build practical skills through hands-on workshops, bootcamps, and industry-focused training programs designed around real-world learning.",
};

export const programsIntro = {
  title: "Explore Our College Programs",
  subtitle:
    "Four formats, one standard of practical, industry-focused learning. Choose the length that fits your campus.",
};

export const programs = [
  {
    id: "1-day-bootcamp",
    slug: "1-day-bootcamp",
    tag: "BOOTCAMP 01",
    duration: "1 DAY",
    title: "1-Day Bootcamp",
    description:
      "A short, intensive learning experience introducing students to trending technologies and creative skills.",
    bullets: ["Intensive", "Introductory"],
    color: "#c9b6f2",
    ink: "#3b2766",
    href: "/college-programs/1-day-bootcamp",
    size: "tall",
  },
  {
    id: "2-day-bootcamp",
    slug: "2-day-bootcamp",
    tag: "BOOTCAMP 02",
    duration: "2 DAYS",
    title: "2-Day Bootcamp",
    description:
      "An interactive two-day hands-on program with practical activities and collaborative exercises.",
    bullets: ["Hands-on", "Collaborative"],
    color: "#b4dea4",
    ink: "#1f4d2e",
    href: "/college-programs/2-day-bootcamp",
    size: "tall",
  },
  {
    id: "1-week-workshop",
    slug: "1-week-workshop",
    tag: "BOOTCAMP 03",
    duration: "1 WEEK",
    title: "1-Week Bootcamp",
    description:
      "A structured week focused on practical knowledge, skill development, and mini-projects.",
    bullets: ["Structured", "Mini-projects"],
    color: "#f2b67a",
    ink: "#7a3d12",
    href: "/college-programs/1-week-workshop",
    size: "tall",
  },
  {
    id: "1-month-dev",
    slug: "1-month-developer-program",
    tag: "WORKSHOP 04",
    duration: "1 MONTH",
    title: "1-Month Workshop",
    description:
      "An intensive month-long program with real-world projects, practical sessions, and industry-oriented learning.",
    bullets: ["Real-world projects", "Industry-led"],
    color: "#9fc8ea",
    ink: "#1a456e",
    href: "/college-programs/1-month-developer-program",
    size: "tall",
  },
  {
    id: "3-month-fsd",
    slug: "3-month-full-stack",
    tag: "",
    duration: "3 MONTH",
    title: "3-Month Workshop",
    description:
      "An intensive month-long program with real-world projects, practical sessions, and industry-oriented learning.",
    bullets: [],
    color: "#e4ceb0",
    ink: "#6b4a22",
    href: "/college-programs/3-month-full-stack",
    size: "wide",
  },
  {
    id: "6-month-ai",
    slug: "6-month-ai-product",
    tag: "",
    duration: "6 MONTH",
    title: "6-Month Workshop",
    description:
      "An intensive month-long program with real-world projects, practical sessions, and industry-oriented learning.",
    bullets: [],
    color: "#6fc8c0",
    ink: "#0f4f4a",
    href: "/college-programs/6-month-ai-product",
    size: "wide",
  },
  {
    id: "1-year-placement",
    slug: "1-year-placement-program",
    tag: "",
    duration: "1 YEAR",
    title: "1-Year Workshop",
    description:
      "An intensive month-long program with real-world projects, practical sessions, and industry-oriented learning.",
    bullets: [],
    color: "#e6d24a",
    ink: "#5c4d0a",
    href: "/college-programs/1-year-placement-program",
    size: "wide",
  },
];

export const placementBanner = {
  tag: "",
  duration: "1 MONTH",
  title: "1-Month Placement Training Curriculum",
  subtitle: "Structured • Practical • Interview-Oriented Program",
  cta: "Explore Curriculum",
  href: "#college-contact",
  color: "#a9d9e6",
  ink: "#164a5c",
};

export const trainers = [
  {
    name: "Sivagaminathan C",
    role: "Data Science, Wells Fargo",
    exp: "10 + Years exp",
    image: "/images/college-programs/trainer-siva.webp",
  },
  {
    name: "Sivagaminathan C",
    role: "Data Science, Wells Fargo",
    exp: "10 + Years exp",
    image: "/images/college-programs/trainer-siva.webp",
  },
  {
    name: "Sivagaminathan C",
    role: "Data Science, Wells Fargo",
    exp: "10 + Years exp",
    image: "/images/college-programs/trainer-siva.webp",
  },
  {
    name: "Sivagaminathan C",
    role: "Data Science, Wells Fargo",
    exp: "10 + Years exp",
    image: "/images/college-programs/trainer-siva.webp",
  },
];

/** Visual order top → bottom (Figma): 04, 03, 02, 01 — staircase L→R */
export const trainingHighlights = [
  {
    step: "04",
    progress: 100,
    title: "PLACEMENT FOCUSED",
    description: "Focus on exactly what employers hire for in IT and software roles.",
    color: "#2f3642",
    titleColor: "#2f3642",
    icon: "target",
    offset: 216,
  },
  {
    step: "03",
    progress: 75,
    title: "INTERVIEW PREPARATION",
    description:
      "Mock interviews, aptitude and resume coaching to help you land the offer.",
    color: "#5b8fd4",
    titleColor: "#3b7bc7",
    icon: "interview",
    offset: 144,
  },
  {
    step: "02",
    progress: 50,
    title: "AI-POWERED TECHNIQUES",
    description: "Use modern AI tools and workflows to code, debug and ship faster.",
    color: "#9b93c0",
    titleColor: "#6f67a3",
    icon: "chip",
    offset: 72,
  },
  {
    step: "01",
    progress: 25,
    title: "PRACTICAL-BASED TRAINING",
    description:
      "Learn by building. Every concept is applied hands-on in labs and real tasks.",
    color: "#6ed6e6",
    titleColor: "#1fa8bb",
    icon: "code",
    offset: 0,
  },
];

/** Detail pages keyed by program slug — same layout as 1-Day Bootcamp */
export const programDetails = {
  "1-day-bootcamp": {
    breadcrumbLabel: "One-Day Bootcamp",
  title: "1-Day Bootcamp",
  subtitle: "Build something real in a single day.",
    bookLabel: "Book this bootcamp",
    heroTint: "#e9e2ff",
    image: "/images/college-programs/bootcamp-students.jpg",
    imageAlt: "Students collaborating during a bootcamp",
    seoDescription:
      "Build something real in a single day. Choose one module — Vibe Coding, Bootstrap, HTML & CSS, AI + Figma, or AI Bot Builder — and publish a live project.",
  stats: [
    { label: "Duration", value: "6 hours", note: "Choose one module" },
    {
      label: "Audience",
      value: "Beginners",
      note: "First-years, non-IT students, curious learners",
    },
    { label: "Prerequisites", value: "None", note: "No coding background needed" },
    {
      label: "Cloud Touchpoint",
      value: "Live online",
      note: "Every project is published on free cloud hosting",
    },
    {
      label: "Outcome",
      value: "Project + Certificate",
      note: "One finished live project and a participation certificate",
    },
  ],
  modulesIntro: {
    title: "Pick your module",
    subtitle: "Select a module to see what you will do and build during the day.",
  },
  modules: [
    {
      id: "A",
      short: "Vibe Coding",
      hint: "Build an app with AI",
      title: "Vibe Coding - Build an app with AI",
      points: [
        "How to prompt AI coding tools: be specific, iterate, review.",
        "Build a working app (to-do, expense tracker or quiz) from prompts.",
        "Debug and edit AI-generated code safely.",
        "Publish the app live on a free cloud host (Vercel / Netlify / GitHub Pages).",
      ],
    },
    {
      id: "B",
      short: "Bootstrap",
      hint: "Responsive layouts",
      title: "Bootstrap - Responsive layouts",
      points: [
        "Grid system, containers, breakpoints.",
        "Navbar, cards, forms, modals, carousel.",
        "Build a responsive landing page.",
        "Publish to a free cloud host.",
      ],
    },
    {
      id: "C",
      short: "HTML & CSS",
      hint: "Web fundamentals",
      title: "HTML & CSS - Web fundamentals",
      points: [
        "Semantic HTML, forms, tables.",
        "Box model, flexbox, basic grid, simple animations.",
        "Build a personal portfolio page.",
        "Publish to GitHub Pages.",
      ],
    },
    {
      id: "D",
      short: "AI + Figma",
      hint: "Design and prototype",
      title: "AI + Figma - Design and prototype",
      points: [
        "Wireframing and layout with AI assistance.",
        "Components, auto-layout, styles.",
        "Clickable prototype of a 3-screen mobile app.",
        "Share a live prototype link.",
      ],
    },
    {
      id: "E",
      short: "AI Bot Builder",
      hint: "Build your own chatbot",
      title: "AI Bot Builder - Build your own chatbot",
      points: [
        "How chatbots work (prompts, context, APIs).",
        "Build a simple Q&A bot for a college or business use case.",
        "Embed it in a web page and deploy it.",
      ],
    },
  ],
  promo: {
    line1: "Go from zero to a live project in 6 hours.",
    line2: "No coding background needed.",
    },
  },

  "2-day-bootcamp": {
    breadcrumbLabel: "Two-Day Bootcamp",
    title: "2-Day Bootcamp",
    subtitle: "Two days of hands-on building with teammates.",
    bookLabel: "Book this bootcamp",
    heroTint: "#e4f5dc",
    image: "/images/college-programs/bootcamp-students.jpg",
    imageAlt: "Students collaborating during a two-day bootcamp",
    seoDescription:
      "An interactive two-day hands-on program with practical activities, collaborative exercises, and a live project.",
    stats: [
      { label: "Duration", value: "2 days", note: "Full-day sessions" },
      {
        label: "Audience",
        value: "Beginners+",
        note: "Students ready for collaborative practice",
      },
      { label: "Prerequisites", value: "None", note: "Basics taught on Day 1" },
      {
        label: "Format",
        value: "Hands-on lab",
        note: "Pair work and guided builds",
      },
      {
        label: "Outcome",
        value: "Team project + Certificate",
        note: "Ship a collaborative mini-product",
      },
    ],
    modulesIntro: {
      title: "Pick your track",
      subtitle: "Select a track to see the two-day plan and what you will build.",
    },
    modules: [
      {
        id: "A",
        short: "Web Starter",
        hint: "HTML, CSS & Bootstrap",
        title: "Web Starter - HTML, CSS & Bootstrap",
        points: [
          "Day 1: page structure, layout systems, and responsive grids.",
          "Day 2: polish UI with Bootstrap components and deploy live.",
          "Build a campus event landing page as a team.",
          "Publish and share a live URL.",
        ],
      },
      {
        id: "B",
        short: "AI App Sprint",
        hint: "Prompt, build, ship",
        title: "AI App Sprint - Prompt, build, ship",
        points: [
          "Day 1: AI coding workflows and rapid prototyping.",
          "Day 2: debugging, refinement, and cloud publish.",
          "Ship a working utility app with your team.",
          "Demo your build to peers.",
        ],
      },
      {
        id: "C",
        short: "Design → Dev",
        hint: "Figma to code",
        title: "Design → Dev - Figma to code",
        points: [
          "Day 1: wireframes and clickable prototypes in Figma.",
          "Day 2: convert key screens into a responsive web page.",
          "Hand off design tokens and components cleanly.",
          "Share prototype + live page links.",
        ],
      },
      {
        id: "D",
        short: "Chatbot Lab",
        hint: "Campus Q&A bot",
        title: "Chatbot Lab - Campus Q&A bot",
        points: [
          "Day 1: prompts, knowledge base, and conversation flow.",
          "Day 2: embed the bot and host it online.",
          "Build a FAQ assistant for a college use case.",
          "Test with real questions from classmates.",
        ],
      },
    ],
    promo: {
      line1: "Two days. One team. One live project.",
      line2: "Learn by building together.",
    },
  },

  "1-week-workshop": {
    breadcrumbLabel: "One-Week Workshop",
    title: "1-Week Workshop",
    subtitle: "A structured week of skills, practice, and mini-projects.",
    bookLabel: "Book this workshop",
    heroTint: "#ffe8d4",
    image: "/images/college-programs/bootcamp-students.jpg",
    imageAlt: "Students in a week-long workshop",
    seoDescription:
      "A structured one-week workshop focused on practical knowledge, skill development, and mini-projects.",
    stats: [
      { label: "Duration", value: "5 days", note: "Mon–Fri intensive" },
      {
        label: "Audience",
        value: "College students",
        note: "IT and non-IT streams welcome",
      },
      { label: "Prerequisites", value: "Basic computer use", note: "No prior coding required" },
      {
        label: "Format",
        value: "Workshop + labs",
        note: "Daily builds with mentor support",
      },
      {
        label: "Outcome",
        value: "Mini-project + Certificate",
        note: "Portfolio-ready work by Friday",
      },
    ],
    modulesIntro: {
      title: "Pick your week track",
      subtitle: "Select a track to see the day-by-day focus and deliverable.",
    },
    modules: [
      {
        id: "A",
        short: "Frontend Week",
        hint: "UI that ships",
        title: "Frontend Week - UI that ships",
        points: [
          "HTML semantics, CSS layout, and responsive patterns.",
          "Component thinking with Bootstrap or plain CSS.",
          "Build and refine a multi-section product page.",
          "Deploy and present your mini-project.",
        ],
      },
      {
        id: "B",
        short: "Python Starter",
        hint: "Logic & automation",
        title: "Python Starter - Logic & automation",
        points: [
          "Core Python syntax, data types, and control flow.",
          "Functions, files, and simple APIs.",
          "Automate a real campus or personal workflow.",
          "Demo a working script or small tool.",
        ],
      },
      {
        id: "C",
        short: "AI Productivity",
        hint: "Tools for students",
        title: "AI Productivity - Tools for students",
        points: [
          "Responsible prompting for study and project work.",
          "Use AI for research summaries, code help, and docs.",
          "Build a personal AI-assisted study kit.",
          "Share a documented workflow your peers can reuse.",
        ],
      },
      {
        id: "D",
        short: "No-Code + AI",
        hint: "Ship without friction",
        title: "No-Code + AI - Ship without friction",
        points: [
          "Map a problem to a simple product flow.",
          "Assemble UI with no-code / low-code tools.",
          "Add AI features where they create clear value.",
          "Launch a usable prototype by week’s end.",
        ],
      },
    ],
    promo: {
      line1: "One focused week. Real skills. A finished mini-project.",
      line2: "Structured learning that sticks.",
    },
  },

  "1-month-developer-program": {
    breadcrumbLabel: "1-Month Developer Program",
    title: "1-Month Developer Program",
    subtitle: "Industry-oriented learning with real-world projects.",
    bookLabel: "Book this program",
    heroTint: "#dcebff",
    image: "/images/college-programs/bootcamp-students.jpg",
    imageAlt: "Students in a one-month developer program",
    seoDescription:
      "An intensive month-long developer program with real-world projects, practical sessions, and industry-oriented learning.",
    stats: [
      { label: "Duration", value: "4 weeks", note: "Project-based schedule" },
      {
        label: "Audience",
        value: "Aspiring developers",
        note: "2nd–4th year students preferred",
      },
      { label: "Prerequisites", value: "Basics helpful", note: "Willingness to build daily" },
      {
        label: "Format",
        value: "Live + practice",
        note: "Mentor reviews every week",
      },
      {
        label: "Outcome",
        value: "Portfolio project",
        note: "Deployed app + certificate",
      },
    ],
    modulesIntro: {
      title: "Program modules",
      subtitle: "Select a module to see what you will learn and ship this month.",
    },
    modules: [
      {
        id: "A",
        short: "Web Foundations",
        hint: "Week 1 focus",
        title: "Web Foundations - Week 1",
        points: [
          "Modern HTML/CSS and responsive layouts.",
          "JavaScript essentials for interactivity.",
          "Git, GitHub, and project hygiene.",
          "Ship a polished personal landing page.",
        ],
      },
      {
        id: "B",
        short: "App Building",
        hint: "Week 2–3 focus",
        title: "App Building - Weeks 2–3",
        points: [
          "Component-based UI and state basics.",
          "Working with APIs and async data.",
          "Forms, validation, and error handling.",
          "Build the core of your portfolio app.",
        ],
      },
      {
        id: "C",
        short: "Ship & Present",
        hint: "Week 4 focus",
        title: "Ship & Present - Week 4",
        points: [
          "Deploy to cloud hosting and set up a custom path.",
          "README, screenshots, and demo script.",
          "Peer review and mentor feedback loops.",
          "Final presentation of your live project.",
        ],
      },
      {
        id: "D",
        short: "Career Touch",
        hint: "Resume & GitHub",
        title: "Career Touch - Resume & GitHub",
        points: [
          "Position your project on GitHub and LinkedIn.",
          "Write bullet points that hire managers scan for.",
          "Practice a short technical walkthrough.",
          "Leave with a clearer internship-ready profile.",
        ],
      },
    ],
    promo: {
      line1: "One month of building like a junior developer.",
      line2: "Leave with a live portfolio project.",
    },
  },

  "3-month-full-stack": {
    breadcrumbLabel: "3-Month Full Stack",
    title: "3-Month Full Stack Developer",
    subtitle: "Frontend, backend, databases, and deployment — end to end.",
    bookLabel: "Book this program",
    heroTint: "#f3e8d8",
    image: "/images/college-programs/bootcamp-students.jpg",
    imageAlt: "Students building full stack projects",
    seoDescription:
      "A three-month full stack developer program covering frontend, backend, databases, and deployment with portfolio projects.",
    stats: [
      { label: "Duration", value: "12 weeks", note: "Progressive milestones" },
      {
        label: "Audience",
        value: "Serious learners",
        note: "Students aiming for internships",
      },
      { label: "Prerequisites", value: "Programming basics", note: "Any language is fine" },
      {
        label: "Stack",
        value: "Full stack",
        note: "UI + API + database + host",
      },
      {
        label: "Outcome",
        value: "Capstone + Certificate",
        note: "Production-style project",
      },
    ],
    modulesIntro: {
      title: "Learning path",
      subtitle: "Select a phase to see skills, tools, and deliverables.",
    },
    modules: [
      {
        id: "A",
        short: "Frontend",
        hint: "UI & client apps",
        title: "Frontend - UI & client apps",
        points: [
          "Modern UI structure, components, and routing.",
          "Forms, state, and consuming REST APIs.",
          "Accessible, responsive design habits.",
          "Ship a multi-page client experience.",
        ],
      },
      {
        id: "B",
        short: "Backend",
        hint: "APIs & auth",
        title: "Backend - APIs & auth",
        points: [
          "Server fundamentals and REST design.",
          "Auth, validation, and secure defaults.",
          "Connect UI to real endpoints.",
          "Document your API for teammates.",
        ],
      },
      {
        id: "C",
        short: "Database",
        hint: "Model & query",
        title: "Database - Model & query",
        points: [
          "Schema design for real app features.",
          "CRUD patterns and relationships.",
          "Seed data and common query patterns.",
          "Wire persistence into your capstone.",
        ],
      },
      {
        id: "D",
        short: "Deploy",
        hint: "Cloud & ops basics",
        title: "Deploy - Cloud & ops basics",
        points: [
          "Environment configs and secrets hygiene.",
          "Deploy frontend and backend to the cloud.",
          "Monitor basic health and fix breakages.",
          "Present a live full stack demo.",
        ],
      },
    ],
    promo: {
      line1: "Three months to think and ship like a full stack developer.",
      line2: "Capstone you can show in interviews.",
    },
  },

  "6-month-ai-product": {
    breadcrumbLabel: "6-Month AI Product",
    title: "6-Month AI Product Engineering",
    subtitle: "Build AI-powered products with modern tooling and product sense.",
    bookLabel: "Book this program",
    heroTint: "#d5f3ef",
    image: "/images/college-programs/bootcamp-students.jpg",
    imageAlt: "Students working on AI product engineering",
    seoDescription:
      "A six-month AI product engineering program to design, build, and ship AI-powered products with modern ML tooling.",
    stats: [
      { label: "Duration", value: "6 months", note: "Phased product sprints" },
      {
        label: "Audience",
        value: "Builders",
        note: "Students exploring AI careers",
      },
      { label: "Prerequisites", value: "Coding basics", note: "Python or JS preferred" },
      {
        label: "Focus",
        value: "AI products",
        note: "APIs, UX, evaluation, shipping",
      },
      {
        label: "Outcome",
        value: "AI product portfolio",
        note: "Shipped demos + certificate",
      },
    ],
    modulesIntro: {
      title: "Program phases",
      subtitle: "Select a phase to see what you will design, build, and evaluate.",
    },
    modules: [
      {
        id: "A",
        short: "AI Foundations",
        hint: "Models & prompts",
        title: "AI Foundations - Models & prompts",
        points: [
          "How modern LLMs and APIs fit into products.",
          "Prompt patterns, grounding, and failure modes.",
          "Build a thin AI feature inside a web app.",
          "Measure quality with simple eval checklists.",
        ],
      },
      {
        id: "B",
        short: "Product Craft",
        hint: "UX for AI",
        title: "Product Craft - UX for AI",
        points: [
          "Map user jobs-to-be-done to AI capabilities.",
          "Design loading, empty, and error states for AI UI.",
          "Prototype flows before heavy engineering.",
          "Validate with peer feedback sessions.",
        ],
      },
      {
        id: "C",
        short: "Engineering",
        hint: "APIs & pipelines",
        title: "Engineering - APIs & pipelines",
        points: [
          "Integrate AI APIs safely on the server.",
          "Caching, rate limits, and cost awareness.",
          "Add logging for debugging model behavior.",
          "Ship an AI-backed feature end to end.",
        ],
      },
      {
        id: "D",
        short: "Ship & Story",
        hint: "Launch & portfolio",
        title: "Ship & Story - Launch & portfolio",
        points: [
          "Package demos with clear problem/solution stories.",
          "Write a case study for GitHub and LinkedIn.",
          "Practice explaining tradeoffs in interviews.",
          "Present your AI product to mentors.",
        ],
      },
    ],
    promo: {
      line1: "Six months of AI product thinking and shipping.",
      line2: "Build demos that stand out.",
    },
  },

  "1-year-placement-program": {
    breadcrumbLabel: "1-Year Placement Program",
    title: "1-Year Placement Program",
    subtitle: "Skills, projects, interviews, and job readiness — year long.",
    bookLabel: "Book this program",
    heroTint: "#f7efb8",
    image: "/images/college-programs/bootcamp-students.jpg",
    imageAlt: "Students in a year-long placement program",
    seoDescription:
      "A year-long placement-focused program covering technical skills, projects, interviews, and career readiness.",
    stats: [
      { label: "Duration", value: "12 months", note: "Semester-aligned path" },
      {
        label: "Audience",
        value: "Final-year focused",
        note: "Students targeting placements",
      },
      { label: "Prerequisites", value: "Commitment", note: "Weekly practice expected" },
      {
        label: "Support",
        value: "Mentors + mocks",
        note: "Interview and resume coaching",
      },
      {
        label: "Outcome",
        value: "Placement readiness",
        note: "Projects + interview muscle",
      },
    ],
    modulesIntro: {
      title: "Year roadmap",
      subtitle: "Select a stage to see focus areas and milestones.",
    },
    modules: [
      {
        id: "A",
        short: "Foundations",
        hint: "Core skills",
        title: "Foundations - Core skills",
        points: [
          "Programming fundamentals and problem-solving habits.",
          "Web or backend path aligned to your target roles.",
          "Version control and collaboration basics.",
          "First portfolio pieces under mentor review.",
        ],
      },
      {
        id: "B",
        short: "Projects",
        hint: "Build depth",
        title: "Projects - Build depth",
        points: [
          "Ship 2–3 substantial projects with clear scope.",
          "Practice reading requirements and estimating work.",
          "Add tests, docs, and deployment where useful.",
          "Present projects in mock hiring panels.",
        ],
      },
      {
        id: "C",
        short: "Interviews",
        hint: "Aptitude & tech",
        title: "Interviews - Aptitude & tech",
        points: [
          "Aptitude patterns and timed practice.",
          "DSA patterns relevant to campus drives.",
          "Behavioral stories using your real projects.",
          "Weekly mock interviews with feedback.",
        ],
      },
      {
        id: "D",
        short: "Job Ready",
        hint: "Offers & growth",
        title: "Job Ready - Offers & growth",
        points: [
          "Resume, LinkedIn, and GitHub polish.",
          "Company shortlists and application cadence.",
          "Offer evaluation and negotiation basics.",
          "Transition plan for your first 90 days on the job.",
        ],
      },
    ],
    promo: {
      line1: "A full year aimed at placement outcomes.",
      line2: "Skills, projects, and interview confidence.",
    },
  },
};

/** @deprecated use programDetails["1-day-bootcamp"] */
export const oneDayBootcamp = programDetails["1-day-bootcamp"];

export function getProgramBySlug(slug) {
  return programs.find((p) => p.slug === slug) || null;
}

export function getProgramDetail(slug) {
  return programDetails[slug] || null;
}

export const programSlugs = Object.keys(programDetails);
