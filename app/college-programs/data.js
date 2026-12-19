/** College Program content — Figma layout + UC-PAL Word doc */

export const collegeHero = {
  title: "Empowering students through Industry-Ready skills",
  titleLines: ["Empowering students through", "Industry-Ready skills"],
  subtitle:
    "UrbanCode helps college students build practical skills through hands-on workshops, bootcamps, and industry-focused training programs designed around real-world learning.",
};

export const programsIntro = {
  title: "Explore Our College Programs",
  subtitle:
    "From one day to one year, one standard of practical, industry-focused learning. Choose the length that fits your campus.",
};

export const collegeFooter = {
  tagline:
    "UrbanCode helps college students build practical skills through hands-on workshops and bootcamps. Choose a format from a one-day intensive to a year-long placement program, all built around real-world learning.",
  cta: "Explore Our Programs",
  href: "#programs",
};

export const programs = [
  {
    id: "1-day-bootcamp",
    slug: "1-day-bootcamp",
    tag: "BOOTCAMP 01",
    duration: "1 DAY",
    title: "1-Day Bootcamp",
    description:
      "Build something real in a single day. Choose one module and publish a live project.",
    bullets: ["Intensive", "Introductory"],
    color: "#c9b2ec",
    from: "#dcc8f8",
    to: "#b59ae0",
    ink: "#6b3fa8",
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
      "From design to a deployed website in 48 hours. Cloud basics plus static hosting on AWS or Azure.",
    bullets: ["Hands-on", "Collaborative"],
    color: "#bae59e",
    from: "#d6f5c0",
    to: "#9ed47c",
    ink: "#3f7a1f",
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
      "Your first full-stack project, running on the cloud. Five days from web foundations to deploy.",
    bullets: ["Structured", "Mini-projects"],
    color: "#f6cca7",
    from: "#fcdcc0",
    to: "#eeb98a",
    ink: "#8a4a12",
    href: "/college-programs/1-week-workshop",
    size: "tall",
  },
  {
    id: "1-month-dev",
    slug: "1-month-developer-program",
    tag: "PROGRAM 04",
    duration: "1 MONTH",
    title: "1-Month Developer Program",
    description:
      "Build and deploy a MERN application on the cloud, with a GitHub portfolio and certificate.",
    bullets: ["Real-world projects", "Industry-led"],
    color: "#b9d5f5",
    from: "#d2e5fb",
    to: "#9bc2ee",
    ink: "#2d5f9e",
    href: "/college-programs/1-month-developer-program",
    size: "tall",
  },
  {
    id: "3-month-fsd",
    slug: "3-month-full-stack",
    tag: "",
    duration: "3 MONTH",
    title: "3 Month Development Program",
    description:
      "Job-ready full-stack skills with DevOps and cloud included. Graduate with a Dockerized project.",
    bullets: [],
    color: "#e4d1a5",
    from: "#faeac4",
    to: "#cbb582",
    ink: "#7a5e22",
    href: "/college-programs/3-month-full-stack",
    size: "wide",
  },
  {
    id: "6-month-ai",
    slug: "6-month-ai-product",
    tag: "",
    duration: "6 MONTH",
    title: "6-Month AI Product Engineering",
    description:
      "Build, deploy and scale AI-powered products on AWS and Azure, including Kubernetes.",
    bullets: [],
    color: "#aeeadb",
    from: "#cdfdf1",
    to: "#86d0be",
    ink: "#1f7a68",
    href: "/college-programs/6-month-ai-product",
    size: "wide",
  },
  {
    id: "1-year-placement",
    slug: "1-year-placement-program",
    tag: "",
    duration: "1 YEAR",
    title: "1-Year Placement Program",
    description:
      "From fundamentals to a job, with real project experience, cloud certification, and placement support.",
    bullets: [],
    color: "#ecdf9d",
    from: "#f9eeb1",
    to: "#d8ca80",
    ink: "#7a6a10",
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
  href: "/college-programs/1-month-placement-curriculum",
  color: "#b8eaf2",
  from: "#d6f9fe",
  to: "#7dcbda",
  ink: "#0f6f86",
};

export const trainers = [
  {
    name: "Sivagaminathan C",
    role: "Data Science, Wells Fargo",
    exp: "10+ Years exp",
    image: "/images/college-programs/trainer-siva.webp",
    position: "center 28%",
  },
  {
    name: "Pushparaj",
    role: "Python / MERN Stack, UrbanCode",
    exp: "4+ Years exp",
    image: "/portfolio/our-team/pusparajportfolio.webp",
    position: "center 18%",
  },
  {
    name: "Jaswanth",
    role: "Designer, UrbanCode",
    exp: "4+ Years exp",
    image: "/portfolio/our-team/jashwanthportfolio.webp",
    position: "center 8%",
  },
  {
    name: "Siva Sankara Pandian",
    role: "MERN Stack Developer, UrbanCode",
    exp: "4+ Years exp",
    image: "/portfolio/our-team/sivashankarportfolio.webp",
    position: "center 6%",
  },
];

/** Visual order top → bottom (Figma): 04, 03, 02, 01. Coordinates are relative to the highlights frame at y=2937. */
export const trainingHighlights = [
  {
    step: "04",
    progress: 100,
    fill: 87.3,
    title: "PLACEMENT FOCUSED",
    description: "Focus on exactly what employers hire for in IT and software roles.",
    color: "#4b5560",
    colorEnd: "#343c46",
    titleColor: "#4b5560",
    icon: "target",
    folderX: 547.39,
    folderY: 144.38,
    rowY: 153.11,
    iconX: 861.65,
    iconY: 202.52,
    titleX: 922.95,
    titleY: 178.09,
    titleW: 385.86,
    descX: 922.95,
    descY: 213.05,
    descW: 385.86,
  },
  {
    step: "03",
    progress: 75,
    fill: 65.47,
    title: "INTERVIEW PREPARATION",
    description:
      "Mock interviews, aptitude and resume coaching to help you land the offer.",
    color: "#5b8fb0",
    colorEnd: "#3f7396",
    titleColor: "#5b8fb0",
    icon: "interview",
    folderX: 419.6,
    folderY: 312.42,
    rowY: 321.15,
    iconX: 733.87,
    iconY: 370.56,
    titleX: 794.58,
    titleY: 346.13,
    titleW: 439.97,
    descX: 794.58,
    descY: 381.1,
    descW: 439.97,
  },
  {
    step: "02",
    progress: 50,
    fill: 43.65,
    title: "AI-POWERED TECHNIQUES",
    description: "Use modern AI tools and workflows to code, debug and ship faster.",
    color: "#a3a8c3",
    colorEnd: "#7e84a3",
    titleColor: "#a3a8c3",
    icon: "chip",
    folderX: 291.8,
    folderY: 480.46,
    rowY: 489.19,
    iconX: 606.06,
    iconY: 538.61,
    titleX: 671.77,
    titleY: 514.17,
    titleW: 439.97,
    descX: 671.77,
    descY: 549.14,
    descW: 439.97,
  },
  {
    step: "01",
    progress: 25,
    fill: 21.82,
    title: "PRACTICAL-BASED TRAINING",
    description:
      "Learn by building. Every concept is applied hands-on in labs and real tasks.",
    color: "#7fd8e6",
    colorEnd: "#4fb0cf",
    titleColor: "#3b9fbd",
    icon: "code",
    folderX: 164,
    folderY: 648.51,
    rowY: 657.23,
    iconX: 478.26,
    iconY: 716,
    titleX: 539.37,
    titleY: 691.52,
    titleW: 354,
    descX: 539.37,
    descY: 726.77,
    descW: 440.35,
  },
];

const bootcampImage = "/images/college-programs/bootcamp-hero-figma.jpg";

/** Detail pages keyed by program slug — same layout as 1-Day Bootcamp */
export const programDetails = {
  "1-day-bootcamp": {
    breadcrumbLabel: "One-Day Bootcamp",
    title: "1-Day Bootcamp",
    subtitle: "Build something real in a single day.",
    bookLabel: "Book this bootcamp",
    heroTint: "#ecdffe",
    accent: "#6b3fa8",
    accentDeep: "#5a3490",
    tabColor: "#9978c7",
    tabFrom: "#6b3fa8",
    tabTo: "#b9a1db",
    image: bootcampImage,
    imageAlt: "Students collaborating during a bootcamp",
    seoDescription:
      "Build something real in a single day. Choose one module — Vibe Coding, Bootstrap, HTML & CSS, AI + Figma, or AI Bot Builder — and publish a live project.",
    footer:
      "Build something real in a single day. Choose one module — Vibe Coding, Bootstrap, HTML & CSS, AI + Figma, or AI Bot Builder — and publish a live project.",
    stats: [
      { label: "Duration", value: "6 hours", note: "Choose one module" },
      {
        label: "Audience",
        value: "Beginners",
        note: "First-years, non-IT students, curious learners",
      },
      { label: "Prerequisite", value: "None", note: "No coding background needed" },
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
        kicker: "Module A",
        title: "Vibe Coding",
        subtitle: "Build an app with AI",
        points: [
          "How to prompt AI coding tools: be specific, iterate, review",
          "Build a working app (to-do, expense tracker or quiz) from prompts",
          "Debug and edit AI-generated code safely",
          "Publish the app live on a free cloud host (Vercel / Netlify / GitHub Pages)",
        ],
      },
      {
        id: "B",
        short: "Bootstrap",
        hint: "Responsive layouts",
        kicker: "Module B",
        title: "Bootstrap",
        subtitle: "Responsive layouts",
        points: [
          "Grid system, containers, breakpoints",
          "Navbar, cards, forms, modals, carousel",
          "Build a responsive landing page",
          "Publish to a free cloud host",
        ],
      },
      {
        id: "C",
        short: "HTML & CSS",
        hint: "Web fundamentals",
        kicker: "Module C",
        title: "HTML & CSS",
        subtitle: "Web fundamentals",
        points: [
          "Semantic HTML, forms, tables",
          "Box model, flexbox, basic grid, simple animations",
          "Build a personal portfolio page",
          "Publish to GitHub Pages",
        ],
      },
      {
        id: "D",
        short: "AI + Figma",
        hint: "Design and prototype",
        kicker: "Module D",
        title: "AI + Figma",
        subtitle: "Design and prototype",
        points: [
          "Wireframing and layout with AI assistance",
          "Components, auto-layout, styles",
          "Clickable prototype of a 3-screen mobile app",
          "Share a live prototype link",
        ],
      },
      {
        id: "E",
        short: "AI Bot Builder",
        hint: "Build your own chatbot",
        kicker: "Module E",
        title: "AI Bot Builder",
        subtitle: "Build your own chatbot",
        points: [
          "How chatbots work (prompts, context, APIs)",
          "Build a simple Q&A bot for a college or business use case",
          "Embed it in a web page and deploy it",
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
    subtitle: "From design to a deployed website in 48 hours.",
    bookLabel: "Book this bootcamp",
    heroTint: "#e4f5dc",
    accent: "#3f7a1f",
    accentDeep: "#2f6416",
    tabColor: "#6fbf45",
    image: bootcampImage,
    imageAlt: "Students collaborating during a two-day bootcamp",
    seoDescription:
      "From design to a deployed website in 48 hours. Design, code, and host a site on AWS or Azure.",
    footer:
      "From design to a deployed website in 48 hours. Design, code, and host the site on AWS or Azure, with cloud basics included.",
    stats: [
      { label: "Duration", value: "2 days", note: "12 hours of hands-on sessions" },
      {
        label: "Audience",
        value: "Beginners",
        note: "Beginners across all branches",
      },
      { label: "Prerequisite", value: "None", note: "No prior coding needed" },
      {
        label: "Cloud Touchpoint",
        value: "Cloud hosting",
        note: "What cloud is, and how to host a site on AWS or Azure",
      },
      {
        label: "Outcome",
        value: "Live website",
        note: "A designed, coded and deployed website",
      },
    ],
    modulesIntro: {
      title: "Pick your day",
      subtitle: "Select a day to see the sessions and what you will build.",
    },
    nextLabel: "Next day →",
    modules: [
      {
        id: "A",
        short: "Day 1",
        hint: "Design and Build",
        kicker: "Day 1",
        title: "Design and Build",
        subtitle: "Wireframe, code, and make it responsive",
        points: [
          "Session 1 (AI + Figma): wireframe and design a 3-page website",
          "Session 2 (HTML & CSS): convert the design into a page",
          "Session 3 (Bootstrap): make it responsive",
          "Session 4: cloud basics, domains, hosting and why companies use cloud"
        ],
      },
      {
        id: "B",
        short: "Day 2",
        hint: "Upgrade and Launch",
        kicker: "Day 2",
        title: "Upgrade and Launch",
        subtitle: "Add features, deploy, and present",
        points: [
          "Session 1 (Vibe Coding): add features using AI (contact form, gallery, dark mode)",
          "Session 2 (AI Bot): add a chatbot widget",
          "Session 3 (Cloud): deploy to AWS S3 static hosting or Azure Static Web Apps",
          "Session 4: team demos and certificates"
        ],
      },
    ],
    promo: {
      line1: "Design it, code it, put it on the cloud.",
      line2: "All in 2 days.",
    },
  },

  "1-week-workshop": {
    breadcrumbLabel: "One-Week Bootcamp",
    title: "1-Week Bootcamp",
    subtitle: "Your first full-stack project, running on the cloud.",
    bookLabel: "Book this bootcamp",
    heroTint: "#ffe8d4",
    accent: "#8a4a12",
    accentDeep: "#6f3b0e",
    tabColor: "#e09a4f",
    image: bootcampImage,
    imageAlt: "Students in a week-long bootcamp",
    seoDescription:
      "Your first full-stack project, running on the cloud. Five days covering web foundations, JavaScript, backend, and AWS or Azure deploy.",
    footer:
      "Your first full-stack project, running on the cloud. Five days from web foundations and JavaScript through backend basics to an AWS or Azure deploy.",
    stats: [
      { label: "Duration", value: "5 days", note: "About 30 hours" },
      {
        label: "Audience",
        value: "1st–2nd year",
        note: "1st and 2nd year students, any branch",
      },
      { label: "Prerequisite", value: "None", note: "Day 1 starts from scratch" },
      {
        label: "Cloud Touchpoint",
        value: "AWS or Azure",
        note: "Cloud fundamentals plus deploying a project",
      },
      {
        label: "Outcome",
        value: "Mini full-stack",
        note: "A mini full-stack project, deployed and demoed",
      },
    ],
    modulesIntro: {
      title: "Pick your day",
      subtitle: "Select a day to see the focus, tools, and what you will build.",
    },
    nextLabel: "Next day →",
    modules: [
      {
        id: "A",
        short: "Day 1",
        hint: "Web Foundations",
        kicker: "Day 1",
        title: "Web Foundations",
        subtitle: "HTML, CSS, Git, and responsive layout",
        points: [
          "HTML5 and CSS3",
          "Git and GitHub basics",
          "Responsive layout"
        ],
      },
      {
        id: "B",
        short: "Day 2",
        hint: "Design and UI",
        kicker: "Day 2",
        title: "Design and UI",
        subtitle: "Bootstrap, Figma, and design-to-code",
        points: [
          "Bootstrap",
          "AI + Figma design and handoff",
          "Convert a Figma design to code"
        ],
      },
      {
        id: "C",
        short: "Day 3",
        hint: "JavaScript",
        kicker: "Day 3",
        title: "JavaScript",
        subtitle: "DOM, fetch, and an interactive app",
        points: [
          "JS fundamentals, DOM, events",
          "Fetch API and JSON",
          "Build an interactive app (weather or quiz)"
        ],
      },
      {
        id: "D",
        short: "Day 4",
        hint: "Backend and Cloud",
        kicker: "Day 4",
        title: "Backend and Cloud Basics",
        subtitle: "APIs, data, and cloud fundamentals",
        points: [
          "Node.js and Express: build a REST API",
          "MongoDB (or SQL) basics: store and read data",
          "Cloud fundamentals: IaaS / PaaS / SaaS, regions, pricing, free tier"
        ],
      },
      {
        id: "E",
        short: "Day 5",
        hint: "Deploy and Present",
        kicker: "Day 5",
        title: "Deploy and Present",
        subtitle: "Ship on AWS or Azure and demo",
        points: [
          "Vibe-code an extra feature using AI",
          "Deploy the app on AWS (Elastic Beanstalk / EC2) or Azure App Service",
          "Team presentations and certificates"
        ],
      },
    ],
    promo: {
      line1: "One week. One full-stack project.",
      line2: "Live on AWS or Azure.",
    },
  },

  "1-month-developer-program": {
    breadcrumbLabel: "1-Month Developer Program",
    title: "1-Month Developer Program",
    subtitle: "Build and deploy a MERN application on the cloud.",
    bookLabel: "Book this program",
    heroTint: "#dcebff",
    accent: "#2d5f9e",
    accentDeep: "#234c80",
    tabColor: "#5b8fd4",
    image: bootcampImage,
    imageAlt: "Students in a one-month developer program",
    seoDescription:
      "Build and deploy a MERN application on the cloud in 4 weeks, with a GitHub portfolio and certificate.",
    footer:
      "Build and deploy a MERN application on the cloud in four weeks. Leave with a GitHub portfolio and a certificate.",
    stats: [
      { label: "Duration", value: "4 weeks", note: "About 20 sessions, 3 hours each" },
      {
        label: "Audience",
        value: "Serious beginners",
        note: "Students who want a serious start in development",
      },
      {
        label: "Prerequisite",
        value: "Basic computer skills",
        note: "HTML/CSS refreshed in Week 1",
      },
      {
        label: "Cloud Touchpoint",
        value: "Deploy + cloud DB",
        note: "Cloud fundamentals, frontend, backend, and cloud databases",
      },
      {
        label: "Outcome",
        value: "MERN + portfolio",
        note: "A deployed MERN app, GitHub portfolio and certificate",
      },
    ],
    modulesIntro: {
      title: "Pick your week",
      subtitle: "Select a week to see what you will learn and ship this month.",
    },
    nextLabel: "Next week →",
    modules: [
      {
        id: "A",
        short: "Week 1",
        hint: "Frontend Foundations",
        kicker: "Week 1",
        title: "Frontend Foundations",
        subtitle: "HTML, CSS, Git, and design-to-code",
        points: [
          "HTML, CSS, Bootstrap",
          "Git and GitHub workflow",
          "AI + Figma basics and design-to-code"
        ],
      },
      {
        id: "B",
        short: "Week 2",
        hint: "JavaScript and React",
        kicker: "Week 2",
        title: "JavaScript and React",
        subtitle: "Modern JS and React fundamentals",
        points: [
          "Modern JavaScript (ES6+, async/await)",
          "React: components, props, state, hooks, routing",
          "Calling APIs from React"
        ],
      },
      {
        id: "C",
        short: "Week 3",
        hint: "Backend and Database",
        kicker: "Week 3",
        title: "Backend and Database",
        subtitle: "APIs, MongoDB, auth, and SQL intro",
        points: [
          "Node.js and Express, REST APIs",
          "MongoDB and Mongoose",
          "JWT authentication",
          "SQL introduction (SELECT, JOIN, GROUP BY)"
        ],
      },
      {
        id: "D",
        short: "Week 4",
        hint: "Cloud and Capstone",
        kicker: "Week 4",
        title: "Cloud and Capstone",
        subtitle: "Deploy on AWS or Azure and demo",
        points: [
          "Cloud fundamentals on AWS and Azure (compute, storage, database, networking basics)",
          "Deploy the frontend (S3 / Static Web Apps) and backend (EC2 / App Service)",
          "Use MongoDB Atlas as the cloud database",
          "Capstone MERN project with AI-assisted development; demo day"
        ],
      },
    ],
    promo: {
      line1: "Build a MERN app and deploy it on the cloud.",
      line2: "In 30 days.",
    },
  },

  "3-month-full-stack": {
    breadcrumbLabel: "3 Month Development Program",
    title: "3 Month Development Program",
    subtitle: "Job-ready full-stack skills with DevOps and cloud included.",
    bookLabel: "Book this program",
    heroTint: "#f3e8d8",
    accent: "#7a5e22",
    accentDeep: "#624b1b",
    tabColor: "#c4a15a",
    image: bootcampImage,
    imageAlt: "Students building full stack projects",
    seoDescription:
      "Job-ready full-stack skills with DevOps and cloud included. Graduate with a Dockerized, cloud-deployed capstone.",
    footer:
      "Job-ready full-stack skills, with DevOps and cloud included. Graduate with a Dockerized capstone deployed on AWS or Azure.",
    stats: [
      { label: "Duration", value: "3 months", note: "About 60 sessions, 3 hours each" },
      {
        label: "Audience",
        value: "Pre-final / final year",
        note: "Students aiming for developer roles",
      },
      {
        label: "Prerequisite",
        value: "Programming helps",
        note: "Basic familiarity helps; fundamentals are revised",
      },
      {
        label: "Cloud Touchpoint",
        value: "Cloud + DevOps",
        note: "Docker, CI/CD, AWS / Azure, Kubernetes demo",
      },
      {
        label: "Outcome",
        value: "Dockerized capstone",
        note: "A Dockerized, cloud-deployed full-stack capstone and a portfolio",
      },
    ],
    modulesIntro: {
      title: "Pick your month",
      subtitle: "Select a month to see skills, tools, and deliverables.",
    },
    nextLabel: "Next month →",
    modules: [
      {
        id: "A",
        short: "Month 1",
        hint: "Frontend Engineering",
        kicker: "Month 1",
        title: "Frontend Engineering",
        subtitle: "HTML, JavaScript, React, and Figma to code",
        points: [
          "HTML, CSS, Bootstrap and Tailwind",
          "Advanced JavaScript (closures, promises, modules)",
          "React with state management (Context / Redux Toolkit)",
          "Figma to code; accessibility and performance"
        ],
      },
      {
        id: "B",
        short: "Month 2",
        hint: "Backend and Databases",
        kicker: "Month 2",
        title: "Backend and Databases",
        subtitle: "MERN, SQL, and optional MEAN or .NET",
        points: [
          "Core track (MERN): Node.js, Express, MongoDB, authentication, file upload, REST design, GraphQL intro",
          "SQL track: PostgreSQL / MySQL, joins, normalization, indexes, transactions",
          "Optional track A (MEAN): Angular components, services, RxJS",
          "Optional track B (.NET): C#, ASP.NET Core Web API, Entity Framework, SQL Server",
          "Testing basics (Jest / Postman)"
        ],
      },
      {
        id: "C",
        short: "Month 3",
        hint: "Cloud and DevOps",
        kicker: "Month 3",
        title: "Cloud and DevOps",
        subtitle: "Docker, CI/CD, AWS, Azure, and Kubernetes demo",
        points: [
          "Docker: images, containers, volumes, Docker Compose",
          "Git workflows and CI/CD with GitHub Actions",
          "AWS: EC2, S3, RDS, IAM, VPC basics, Load Balancer",
          "Azure: App Service, Blob Storage, Azure SQL, Azure DevOps basics",
          "Kubernetes demo: pods, deployments, services",
          "Capstone: Dockerized full-stack app deployed on AWS or Azure with a CI/CD pipeline"
        ],
      },
    ],
    promo: {
      line1: "Learn the full stack and the cloud that runs it.",
      line2: "Graduate with a deployed, Dockerized project.",
    },
  },

  "6-month-ai-product": {
    breadcrumbLabel: "6-Month AI Product",
    title: "6-Month AI Product Engineering",
    subtitle: "Build, deploy and scale AI-powered products.",
    bookLabel: "Book this program",
    heroTint: "#d5f3ef",
    accent: "#1f7a68",
    accentDeep: "#186354",
    tabColor: "#3eae9a",
    image: bootcampImage,
    imageAlt: "Students working on AI product engineering",
    seoDescription:
      "Build, deploy and scale AI-powered products. Six months covering full stack, cloud, Kubernetes, and AI engineering.",
    footer:
      "Build, deploy, and scale AI-powered products on AWS and Azure. Six months covering full stack, Kubernetes, and AI engineering.",
    stats: [
      { label: "Duration", value: "6 months", note: "About 120 sessions, 3 hours each" },
      {
        label: "Audience",
        value: "Final year / graduates",
        note: "Students targeting product or AI roles",
      },
      {
        label: "Prerequisite",
        value: "Programming knowledge",
        note: "Or completion of the FSD program",
      },
      {
        label: "Cloud Touchpoint",
        value: "AWS + Azure depth",
        note: "Kubernetes, CI/CD, monitoring, AI services on cloud",
      },
      {
        label: "Outcome",
        value: "Shipped AI product",
        note: "Cloud architecture portfolio and certification readiness",
      },
    ],
    modulesIntro: {
      title: "Pick your phase",
      subtitle: "Select a phase to see what you will design, build, and evaluate.",
    },
    nextLabel: "Next phase →",
    modules: [
      {
        id: "A",
        short: "Months 1–2",
        hint: "Full Stack Accelerator",
        kicker: "Months 1 and 2",
        title: "Full Stack Accelerator",
        subtitle: "Frontend, backend, and a second stack",
        points: [
          "Frontend: React, Tailwind, Figma to code",
          "Backend: MERN or MEAN, REST and GraphQL",
          "SQL and NoSQL databases",
          "Second stack: choose Angular or .NET Core"
        ],
      },
      {
        id: "B",
        short: "Month 3",
        hint: "Architecture",
        kicker: "Month 3",
        title: "Architecture and Engineering Practices",
        subtitle: "System design, security, and clean architecture",
        points: [
          "System design: monolith vs microservices, scalability, caching (Redis), queues",
          "API security, OAuth, secrets management",
          "Testing strategy, code review, clean architecture"
        ],
      },
      {
        id: "C",
        short: "Month 4",
        hint: "Cloud and Kubernetes",
        kicker: "Month 4",
        title: "Cloud, Containers and Kubernetes",
        subtitle: "Docker, AWS, Azure, IaC, and CI/CD",
        points: [
          "Docker in depth, multi-stage builds, registries (ECR / ACR)",
          "Kubernetes: deployments, services, ingress, config maps, scaling",
          "AWS: EC2, ECS / EKS, Lambda, S3, RDS, CloudWatch, IAM",
          "Azure: App Service, AKS, Functions, Blob, Azure SQL, Azure Monitor",
          "Infrastructure as Code intro (Terraform)",
          "CI/CD pipelines with GitHub Actions and Azure DevOps"
        ],
      },
      {
        id: "D",
        short: "Month 5",
        hint: "AI Engineering",
        kicker: "Month 5",
        title: "AI Engineering",
        subtitle: "LLMs, RAG, agents, and cloud AI services",
        points: [
          "LLM APIs and prompt engineering",
          "Embeddings, vector databases and RAG",
          "Agents and tool use; evaluating AI output",
          "Cloud AI services (AWS Bedrock, Azure OpenAI); cost and latency control",
          "Responsible AI, safety and privacy"
        ],
      },
      {
        id: "E",
        short: "Month 6",
        hint: "Product Capstone",
        kicker: "Month 6",
        title: "Product Building and Capstone",
        subtitle: "MVP, Kubernetes deploy, launch, and pitch",
        points: [
          "Product thinking: problem, user, MVP, metrics",
          "AI + Figma prototyping and user testing",
          "Team-built AI product, deployed on Kubernetes in the cloud",
          "Monitoring, logging and cost management",
          "Launch, demo day and pitch"
        ],
      },
    ],
    promo: {
      line1: "Build AI products and run them at scale.",
      line2: "On AWS and Azure.",
    },
  },

  "1-year-placement-program": {
    breadcrumbLabel: "1-Year Placement Program",
    title: "1-Year Placement Program",
    subtitle: "From fundamentals to a job, with real project experience.",
    bookLabel: "Book this program",
    heroTint: "#f7efb8",
    accent: "#7a6a10",
    accentDeep: "#62550c",
    tabColor: "#c4b24a",
    image: bootcampImage,
    imageAlt: "Students in a year-long placement program",
    seoDescription:
      "From fundamentals to a job, with real project experience, cloud certification preparation, and placement support.",
    footer:
      "From fundamentals to a job, with real project experience. Cloud certification preparation and placement support run across the full year.",
    stats: [
      { label: "Duration", value: "12 months", note: "4 quarters" },
      {
        label: "Audience",
        value: "Job seekers",
        note: "Students and graduates who want placement support",
      },
      { label: "Prerequisite", value: "None", note: "The program starts from foundations" },
      {
        label: "Cloud Touchpoint",
        value: "Cloud every quarter",
        note: "Ending with AWS and Azure certification preparation",
      },
      {
        label: "Outcome",
        value: "Job-ready profile",
        note: "Deployable skills, 2–3 real projects, a cloud certification and placement support",
      },
    ],
    modulesIntro: {
      title: "Pick your quarter",
      subtitle: "Select a quarter to see focus areas and milestones.",
    },
    nextLabel: "Next quarter →",
    modules: [
      {
        id: "A",
        short: "Quarter 1",
        hint: "Foundations",
        kicker: "Quarter 1",
        title: "Foundations",
        subtitle: "Full-stack curriculum, DSA, and aptitude",
        points: [
          "The complete 3-month FSD curriculum: frontend, MERN, SQL, Docker and basic cloud deployment",
          "Data structures and algorithms basics",
          "Aptitude and logical reasoning"
        ],
      },
      {
        id: "B",
        short: "Quarter 2",
        hint: "Advanced Stacks",
        kicker: "Quarter 2",
        title: "Advanced Stacks and Problem Solving",
        subtitle: "MEAN, .NET, SQL, and DSA",
        points: [
          "MEAN stack and .NET Core in depth",
          "Advanced SQL, stored procedures, query tuning",
          "DSA problem solving and design patterns",
          "Microservices fundamentals"
        ],
      },
      {
        id: "C",
        short: "Quarter 3",
        hint: "Cloud, DevOps and AI",
        kicker: "Quarter 3",
        title: "Cloud, DevOps and AI",
        subtitle: "AWS, Azure, certification, and AI engineering",
        points: [
          "AWS and Azure in depth: compute, storage, networking, security, serverless",
          "Docker, Kubernetes, CI/CD, Terraform basics",
          "Certification preparation: AWS Cloud Practitioner / Solutions Architect Associate, Azure AZ-900 / AZ-204",
          "AI engineering module: LLM APIs, RAG, agents"
        ],
      },
      {
        id: "D",
        short: "Quarter 4",
        hint: "Implementation",
        kicker: "Quarter 4",
        title: "Implementation and Placement",
        subtitle: "Real projects, portfolio, and interviews",
        points: [
          "Team-based implementation of real client or industry projects with sprints, code reviews and cloud deployments",
          "Resume, LinkedIn and GitHub portfolio building",
          "Mock technical interviews, system design rounds and HR preparation",
          "Company drives and referral support"
        ],
      },
    ],
    promo: {
      line1: "One year to a job-ready profile: full stack, cloud-certified,",
      line2: "with real project experience.",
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
