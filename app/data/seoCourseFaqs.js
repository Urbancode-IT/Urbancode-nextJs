import { getCoursePath } from "@/lib/courseSlugs";

/**
 * Course / category FAQs tuned for Tamil Nadu + Chennai SEO.
 * Every course receives bespoke technical/syllabus FAQs first, followed by
 * duration/curriculum-aware course FAQs and category guidance.
 */

const tn = "Tamil Nadu";
const chennai = "Chennai";

export const categoryFaqs = {
  "fullstack-development": [
    {
      question: `Which full stack development course should I choose in ${chennai}, ${tn}?`,
      answer: `[Urbancode Edutech](/) in Velachery, Pallikaranai and Tirunelveli offers job-oriented [Full Stack Development](/full-stack-development-course-in-chennai) and [AI-Powered Full Stack](/ai-powered-fullstack-training-in-chennai) pathways with React, Next.js, Node.js, MongoDB, live projects, and placement assistance across ${tn}.`,
      highlight: true,
    },
    {
      question: `Is AI-Powered Full Stack better than a traditional MERN course in ${chennai}?`,
      answer:
        "Yes. Urbancode’s [AI-Powered Full Stack](/ai-powered-fullstack-training-in-chennai) program covers MERN/Next.js plus GitHub Copilot, OpenAI/Gemini APIs, and LangChain so graduates from Tamil Nadu compete for modern developer roles.",
    },
    {
      question: `Do you offer weekend full stack classes for working professionals in ${tn}?`,
      answer:
        "Yes. Weekday and weekend batches are available online and offline at our Chennai branches, with Tamil/English mentoring and internship options. Explore [Full Stack courses](/full-stack-development-course-in-chennai).",
    },
    {
      question: "Does Urbancode provide placement after the Full Stack course?",
      answer:
        "Yes. You get resume building, mock interviews, and placement assistance with hiring partners. Many learners from Chennai and across Tamil Nadu move into developer roles after the [Full Stack](/full-stack-development-course-in-chennai) program.",
    },
  ],
  "software-testing": [
    {
      question: `Where can I learn software testing / QA automation in ${chennai}?`,
      answer: `Urbancode Edutech’s [Software Testing](/software-testing-course-in-chennai) course covers Playwright, Selenium, API testing, and CI/CD - suitable for freshers and career switchers in ${tn}.`,
      highlight: true,
    },
    {
      question: "Can non-IT graduates join the testing course in Tamil Nadu?",
      answer:
        "Yes. Many non-IT graduates from Tamil Nadu start with manual testing fundamentals, then move to Playwright/Selenium automation with guided projects and interview prep.",
    },
    {
      question: "Is Playwright taught along with Selenium at Urbancode?",
      answer:
        "Yes. The curriculum includes both Selenium (Java) and Playwright (TypeScript/JavaScript) plus Postman API testing so you stay current with modern QA hiring needs.",
    },
    {
      question: `Where are the software testing classes conducted in ${chennai}?`,
      answer:
        "Offline classes run at Velachery, Pallikaranai and Tirunelveli, with live online options for learners across Tamil Nadu.",
    },
  ],
  "ai-and-data-science": [
    {
      question: `Where can I learn AI, Generative AI and Data Science in ${chennai}, ${tn}?`,
      answer: `[Urbancode Edutech](/) offers [Generative AI](/generative-ai-training-in-chennai), [AI/ML](/ai-and-machine-learning-training-in-chennai), and Data Analytics programs with Python, LLMs, RAG, Power BI, and placement assistance for students across ${tn}.`,
      highlight: true,
    },
    {
      question: "Do I need coding experience for Generative AI training?",
      answer:
        "Basic Python helps but beginners are welcome. The Chennai program starts with fundamentals and builds up to RAG apps, prompt engineering, and LLM APIs.",
    },
    {
      question: `Are Data Analytics courses available for college students in ${tn}?`,
      answer:
        "Yes. SQL, Python, Power BI/Tableau, and portfolio projects prepare Tamil Nadu college students for analyst and fresher data roles.",
    },
    {
      question: "What jobs can I get after AI / Data courses at Urbancode?",
      answer:
        "Common roles include Data Analyst, AI Engineer, ML Engineer, Generative AI Developer, and BI Analyst, with internship and placement support.",
    },
  ],
  "cloud-and-devops": [
    {
      question: `Where can I learn AWS DevOps / Cloud in ${chennai}?`,
      answer: `Urbancode’s [AWS](/aws-training-in-chennai) & DevOps training covers EC2, S3, Lambda, Docker, Kubernetes, Terraform, and Jenkins with hands-on labs for learners in ${tn}. Explore [Cloud and DevOps](/cloud-computing-and-devops-course-in-chennai).`,
      highlight: true,
    },
    {
      question: "Is this course suitable for freshers in Tamil Nadu?",
      answer:
        "Yes. Freshers and career switchers get lab-based cloud practice, interview prep, and placement assistance from our Chennai campuses.",
    },
    {
      question: "Do you teach Docker and Kubernetes?",
      answer:
        "Yes. Containerization, orchestration, CI/CD, and infrastructure-as-code are core parts of the DevOps track.",
    },
    {
      question: "Online vs offline AWS training in Chennai?",
      answer:
        "Both modes are available. Offline at Velachery, Pallikaranai and Tirunelveli, and live online for students across Tamil Nadu.",
    },
  ],
  "programming-languages": [
    {
      question: `Where can I learn Java and Python in ${chennai}, ${tn}?`,
      answer: `[Urbancode Edutech](/) offers [Programming Languages](/programming-languages-course-in-chennai) courses including Core Java, Python, C/C++ with projects and placement assistance.`,
      highlight: true,
    },
    {
      question: "Which programming language should beginners learn first?",
      answer:
        "Python is beginner-friendly for data/AI paths; Java is strong for enterprise roles. Counsellors at Urbancode Chennai help you choose based on career goals.",
    },
    {
      question: "Are classes available in Tamil?",
      answer:
        "Yes. Mentoring is available in Tamil and English so learners across Tamil Nadu can follow comfortably.",
    },
    {
      question: "Do programming courses include internship?",
      answer:
        "Yes. Eligible students can take 1-3 month internships with project work and completion certificates.",
    },
  ],
  "ui-ux-designing": [
    {
      question: `Where can I learn UI/UX design in ${chennai}?`,
      answer: `Urbancode’s [UI/UX Designing](/ui-ux-designing-course-in-chennai) program covers Figma, wireframing, prototyping, and portfolio projects for design careers in ${tn}.`,
      highlight: true,
    },
    {
      question: "Do I need coding knowledge for UI/UX?",
      answer:
        "No. Design tools and UX process come first. Optional web basics help when collaborating with developers.",
    },
    {
      question: "Will I get a design portfolio?",
      answer:
        "Yes. You build case studies and Figma prototypes you can share with recruiters in Chennai and across India.",
    },
    {
      question: "Weekend UI/UX batches in Tamil Nadu?",
      answer:
        "Weekend and weekday batches are offered online and offline from our Chennai branches.",
    },
  ],
  "data-engineering": [
    {
      question: `Where can I learn Data Engineering with Microsoft Azure in ${chennai}, ${tn}?`,
      answer: `[Urbancode Edutech](/) offers a practical [Data Engineering with Microsoft Azure](/data-engineering-with-microsoft-azure-training-in-chennai) programme covering SQL, Python, data modelling, Star/Snowflake schema, Azure Data Factory, Azure Synapse Analytics, Apache Spark, PySpark and Databricks, plus a focused [Snowflake](/snowflake-training-in-chennai) course for cloud warehousing, dbt and AWS S3 - with live projects and placement assistance for learners across ${tn}.`,
      highlight: true,
    },
    {
      question: "Difference between Data Analytics and Data Engineering?",
      answer:
        "Data Analytics focuses on insights and dashboards (SQL, Power BI, Python analysis). Data Engineering focuses on building reliable pipelines and warehouses. Explore both at Urbancode via [AI and Data Science](/ai-and-data-science-course-in-chennai) and [Data Engineering](/data-engineering-course-in-chennai).",
    },
    {
      question: "Is SQL and Python mandatory for Data Engineering?",
      answer:
        "Yes. Strong SQL and Python are foundational. Urbancode’s Chennai [Data Engineering with Microsoft Azure](/data-engineering-with-microsoft-azure-training-in-chennai) curriculum builds SQL and Python first, then cloud pipeline tools.",
    },
    {
      question: "Who should join the Data Engineering course?",
      answer:
        "IT freshers, SQL/database professionals, Python developers, analysts, and working professionals in Tamil Nadu who want cloud data / pipeline careers. Start with the [Data Engineering](/data-engineering-course-in-chennai) category or book a [demo](/book-demo).",
    },
  ],
  automation: [
    {
      question: `Microsoft Power Automate course in ${chennai}?`,
      answer: `Urbancode’s Automation track teaches Power Automate and workflow automation for business and IT roles across ${tn}.`,
      highlight: true,
    },
    {
      question: "Is coding required for Power Automate?",
      answer:
        "Basic logic helps; heavy coding is not required. Trainers guide you through real business workflows.",
    },
    {
      question: "Career options after automation training?",
      answer:
        "RPA/automation analyst, business process roles, and IT support automation positions.",
    },
    {
      question: "Online classes for Tamil Nadu learners?",
      answer:
        "Yes. Live online and Chennai classroom options are available.",
    },
  ],
  "kidz-space": [
    {
      question: `Where can kids learn coding in ${chennai}?`,
      answer: `Urbancode Kidz Space offers Scratch, Python, junior web, and AI/ML foundations for school students in ${tn}.`,
      highlight: true,
    },
    {
      question: "From which age can kids join?",
      answer:
        "Programs are designed for school-age learners. Counsellors recommend the right track by age and interest.",
    },
    {
      question: "Are kids classes offline in Velachery?",
      answer:
        "Yes. Offline sessions run in Chennai branches with safe, mentor-led labs; online options are also available.",
    },
    {
      question: "Do kids get certificates?",
      answer:
        "Yes. Students receive completion certificates and project showcases parents can review.",
    },
  ],
  "digital-marketing": [
    {
      question: `Where can I learn Digital Marketing and SEO in ${chennai}, ${tn}?`,
      answer: `Urbancode covers [Digital Marketing](/digital-marketing-course-in-chennai) including [SEO](/seo-training-in-chennai), [Social Media Management](/social-media-management-training-in-chennai), [LinkedIn Marketing](/linkedin-marketing-and-personal-branding-training-in-chennai), and [Meta Campaigns](/meta-campaigns-training-in-chennai) with practical campaign exercises.`,
      highlight: true,
    },
    {
      question: "Is this useful if Google Ads or Meta campaigns are already running?",
      answer:
        "Yes. You learn to improve Quality Score, landing-page SEO, audience targeting, and conversion tracking so campaigns perform more effectively.",
    },
    {
      question: "Do you teach Tamil Nadu local SEO?",
      answer:
        "Yes. Local SEO for Chennai and Tamil Nadu businesses, including Google Business Profile signals, local keywords, and content planning, is part of practical training.",
    },
    {
      question: "What career support is included after Digital Marketing training?",
      answer:
        "Placement assistance, portfolio reviews, and interview preparation are provided for SEO, social media, and performance marketing roles.",
    },
  ],
  database: [
    {
      question: `Which database courses are available at Urbancode in ${chennai}?`,
      answer: `[Urbancode Edutech](/) offers [MongoDB](/mongodb-database-training-in-chennai), [MSSQL](/mssql-database-training-in-chennai), [MySQL](/mysql-database-training-in-chennai), and [PostgreSQL](/postgresql-database-training-in-chennai) courses covering schema design, querying, indexing, and administration.`,
      highlight: true,
    },
    {
      question: "Should I learn SQL or NoSQL first?",
      answer:
        "Relational SQL databases like MySQL, MSSQL, or PostgreSQL are ideal starting points for most analytics and backend roles, while MongoDB fits document-based Node.js applications.",
    },
    {
      question: "Are database classes suitable for non-IT beginners?",
      answer:
        "Yes. Database courses start from table design and basic queries before advancing to joins, stored procedures, views, and performance tuning.",
    },
  ],
  "net-working": [
    {
      question: `Where can I learn CCNA, Cybersecurity and Ethical Hacking in ${chennai}?`,
      answer: `Explore [Cybersecurity & Networking](/networking-and-cybersecurity-course-in-chennai) at Urbancode covering [CCNA](/ccna-training-in-chennai), [Cybersecurity](/cybersecurity-training-in-chennai), and [Ethical Hacking](/ethical-hacking-training-in-chennai) with practical lab simulations.`,
      highlight: true,
    },
    {
      question: "Do I need prior coding experience for CCNA or Cybersecurity?",
      answer:
        "Basic computer familiarity is enough to begin CCNA networking fundamentals. Scripting basics are introduced gradually during security modules.",
    },
  ],
  "health-care": [
    {
      question: `What does the Medical Coding and Billing track in ${chennai} cover?`,
      answer: `Urbancode's [Health Care](/healthcare-and-medical-coding-course-in-chennai) track covers [Medical Coding](/medical-coding-training-in-chennai) (ICD-10-CM, CPT, HCPCS Level II, anatomy) and [Medical Billing](/medical-billing-training-in-chennai) revenue cycle workflows.`,
      highlight: true,
    },
    {
      question: "Who can join Medical Coding training?",
      answer:
        "Life science, pharmacy, nursing, allied health, and other eligible graduates looking to start a career in healthcare documentation and coding.",
    },
  ],
  crm: [
    {
      question: `What Salesforce courses does Urbancode offer in ${chennai}?`,
      answer: `Choose between [Salesforce Administrator](/salesforce-administrator-training-in-chennai) (no-code CRM configuration, flows, security) and [Salesforce Developer](/salesforce-developer-training-in-chennai) (Apex, SOQL, LWC, integrations) under our [CRM](/salesforce-and-crm-course-in-chennai) track.`,
      highlight: true,
    },
  ],
  "app-development": [
    {
      question: `What mobile app development course is available in ${chennai}?`,
      answer: `Urbancode offers [React Native](/react-native-app-development-training-in-chennai) training to build cross-platform Android and iOS apps using JavaScript and React.`,
      highlight: true,
    },
  ],
  languages: [
    {
      question: `What communication and English courses are available at Urbancode?`,
      answer: `Explore [Spoken English](/spoken-english-training-in-chennai), [Corporate Communication](/corporate-communication-training-in-chennai), [English Language](/english-language-training-in-chennai), and [IELTS General Training](/ielts-general-training-in-chennai) with small-batch practice and trainer feedback.`,
      highlight: true,
    },
  ],
  default: [
    {
      question: `Why choose Urbancode Edutech in ${chennai}, ${tn}?`,
      answer: `Industry mentors, live projects, Tamil/English support, classroom campuses in Velachery, Pallikaranai and Tirunelveli, and placement assistance make [Urbancode Edutech](/) a strong choice across ${tn}. Browse all [courses](/courses).`,
      highlight: true,
    },
    {
      question: "Do you provide internship and placement support?",
      answer:
        "Yes. Eligible learners get [internships](/internship), mock interviews, and placement support after course completion.",
    },
    {
      question: "Are courses available online for students outside Chennai?",
      answer:
        "Yes. Live online batches serve learners across Tamil Nadu and India, with the same curriculum as classroom training. See our [courses](/courses).",
    },
    {
      question: "How do I book a free demo?",
      answer:
        "Book a free demo or counselling via [Book a Demo](/book-demo) or call our Chennai student support team.",
    },
  ],
};

/**
 * Bespoke course-specific FAQs keyed by `${categorySlug}/${courseSlug}` (or `courseSlug`).
 * Covers all 77 courses in coursesData.js so every course page leads with truly course-relevant Q&As.
 */
const COURSE_SPECIFIC_FAQS = {
  // ── Programming Languages ────────────────────────────────────────────────
  "sap-abap": [
    {
      question: "What technical modules are covered in the SAP ABAP course in Chennai?",
      answer:
        "[SAP ABAP](/sap-abap-training-in-chennai) covers ABAP Workbench (SE80/SE38), ABAP Data Dictionary (DDIC), Internal Tables, Modularization, Classic & ALV Reports, BAPI/BAdI Enhancements, SmartForms, OOP ABAP, and OData fundamentals.",
      highlight: true,
    },
    {
      question: "Do I need prior SAP functional experience before learning SAP ABAP?",
      answer:
        "No prior SAP module knowledge is required. Basic programming logic is helpful, and trainers introduce SAP navigation, ERP tables, and ABAP syntax step by step.",
    },
    {
      question: "What job roles can I apply for after SAP ABAP training?",
      answer:
        "Graduates apply for SAP ABAP Developer, SAP Technical Consultant, and ERP Integration Developer roles across enterprise IT services and product companies.",
    },
  ],
  "core-java": [
    {
      question: "What concepts will I learn in Core Java training at Urbancode?",
      answer:
        "[Core Java](/core-java-training-in-chennai) builds strong foundations in Java syntax, data types, control flow, Object-Oriented Programming (encapsulation, inheritance, polymorphism, abstraction), exception handling, File I/O, and the Collections framework.",
      highlight: true,
    },
    {
      question: "Is Core Java suitable for complete beginners in programming?",
      answer:
        "Yes. Core Java starts from setting up JDK and writing your first program, with bilingual Tamil and English explanations and guided coding exercises.",
    },
    {
      question: "Which career paths open up after completing Core Java?",
      answer:
        "Core Java prepares you for [Advanced Java](/advanced-java-training-in-chennai), [Java Full Stack Development](/java-full-stack-development-training-in-chennai), Android basics, and Java-based [Selenium](/selenium-training-in-chennai) automation testing.",
    },
  ],
  "advanced-java": [
    {
      question: "What is the difference between Core Java and Advanced Java?",
      answer:
        "While Core Java focuses on OOP fundamentals and desktop logic, [Advanced Java](/advanced-java-training-in-chennai) covers Collections deep dives, multithreading, JDBC database connectivity, Servlets, JSP, and web/enterprise application concepts.",
      highlight: true,
    },
    {
      question: "What prerequisites are needed for Advanced Java?",
      answer:
        "Familiarity with Core Java syntax, OOP principles, classes, loops, and basic SQL makes Advanced Java smooth to follow.",
    },
    {
      question: "How does Advanced Java help with Spring Boot or backend interviews?",
      answer:
        "Understanding Collections, concurrency, JDBC, and request-response lifecycles gives you the exact internals interviewers test before hiring Spring Boot and enterprise backend engineers.",
    },
  ],
  "core-python": [
    {
      question: "What will I master in the Core Python course in Chennai?",
      answer:
        "[Core Python](/core-python-training-in-chennai) covers variables, loops, functions, lists/tuples/dictionaries/sets, string processing, error handling, file handling, and OOP concepts through practical problem-solving.",
      highlight: true,
    },
    {
      question: "Is Core Python good for non-IT beginners before AI or Data Analytics?",
      answer:
        "Yes. Python's readable syntax makes [Core Python](/core-python-training-in-chennai) the easiest starting point for non-IT graduates heading into [Data Analytics](/data-analytics-training-in-chennai), [AI & ML](/ai-and-machine-learning-training-in-chennai), or [Python Full Stack](/python-full-stack-training-in-chennai).",
    },
    {
      question: "Will I work on practical coding exercises during Core Python?",
      answer:
        "Every session includes live coding practice in VS Code / Jupyter so you build logic independently rather than just watching slides.",
    },
  ],
  "programming-languages/advanced-python": [
    {
      question: "What advanced topics are covered beyond Core Python?",
      answer:
        "[Advanced Python](/advanced-python-training-in-chennai) deepens your command of comprehensions, decorators, generators, OOP architecture, regex, APIs, database integration, and building modular Python applications.",
      highlight: true,
    },
    {
      question: "Who should join Advanced Python?",
      answer:
        "Learners who already know Python basics (loops, functions, lists) and want to build backend utilities, automation scripts, or transition cleanly into Django/FastAPI and data pipelines.",
    },
    {
      question: "How long does the Advanced Python program take?",
      answer:
        "The intensive Advanced Python track is structured over 1 month of mentor-led coding labs and mini-projects.",
    },
  ],
  "c-and-c++-programming": [
    {
      question: "Why learn C and C++ programming in Chennai today?",
      answer:
        "[C & C++ Programming](/c-and-cpp-programming-training-in-chennai) strengthens low-level memory thinking, pointers, arrays, structures, and C++ OOP—key skills for college placements, embedded systems, and [DSA](/data-structures-and-algorithms-training-in-chennai).",
      highlight: true,
    },
    {
      question: "What topics are included in C and C++ training?",
      answer:
        "You practise C control flow, functions, arrays, strings, pointers, dynamic memory allocation, file I/O, followed by C++ classes, constructors, inheritance, polymorphism, and STL containers.",
    },
    {
      question: "Is this course helpful for engineering college students preparing for campus placements?",
      answer:
        "Yes. Most product and core IT campus recruitment tests evaluate C/C++ dry-runs, pointer questions, and basic algorithmic problem-solving covered directly in this syllabus.",
    },
  ],
  "data-structures-and-algorithms-(dsa)": [
    {
      question: "Which data structures and algorithms are covered in Urbancode's DSA course?",
      answer:
        "[DSA Training](/data-structures-and-algorithms-training-in-chennai) covers time/space complexity, arrays, strings, recursion, sorting & searching, linked lists, stacks, queues, trees, graphs, and dynamic programming patterns.",
      highlight: true,
    },
    {
      question: "Which programming language can I use during DSA practice?",
      answer:
        "Learners typically solve DSA problems using C++, Java, or Python with step-by-step logic breakdowns and dry-run explanations from trainers.",
    },
    {
      question: "How does DSA help crack product-company technical interviews?",
      answer:
        "Coding rounds at top software companies evaluate optimized problem-solving under constraints—our structured pattern practice improves your accuracy and speed in live coding interviews.",
    },
  ],
  "html-and-css": [
    {
      question: "What will I build in the HTML & CSS Web Design course?",
      answer:
        "[HTML & CSS Training](/html-and-css-training-in-chennai) teaches semantic HTML5, responsive page layouts, Flexbox, CSS Grid, forms, animations, and mobile-first UI styling by building multi-section responsive web pages.",
      highlight: true,
    },
    {
      question: "Do I need any technical background to learn HTML and CSS?",
      answer:
        "None at all. This 1-month foundation course is built for complete beginners, students, and aspiring UI designers starting frontend development.",
    },
    {
      question: "What should I learn after HTML & CSS?",
      answer:
        "After mastering HTML5 and CSS3, learners naturally progress into [React.js](/reactjs-training-in-chennai), [Java Full Stack](/java-full-stack-development-training-in-chennai), [Python Full Stack](/python-full-stack-training-in-chennai), or [MERN Stack](/mern-stack-training-in-chennai).",
    },
  ],

  // ── Fullstack Development ────────────────────────────────────────────────
  "ai-software-engineering": [
    {
      question: "What is covered in the 6-month AI Software Engineering program?",
      answer:
        "[AI Software Engineering](/ai-software-engineering-training-in-chennai) is a comprehensive 6-month pathway combining HTML/CSS/Bootstrap, JavaScript, React, Node.js/Express, MongoDB, AWS deployment basics, React Native mobile apps, and AI-assisted development workflows.",
      highlight: true,
    },
    {
      question: "Is AI Software Engineering suitable if I want web, cloud and mobile skills together?",
      answer:
        "Yes. Instead of a short single-tool course, this extended program gives freshers time to build full-stack web applications, REST APIs, mobile UIs, and cloud deployments in one guided track.",
    },
    {
      question: "What portfolio projects do learners complete in AI Software Engineering?",
      answer:
        "Learners build end-to-end responsive web apps, JWT-secured backend APIs, cloud-hosted capstone projects, and a mobile app prototype reviewed by working engineers.",
    },
  ],
  "ai-powered-fullstack": [
    {
      question: "Who should join the AI-Powered Full Stack course in Chennai?",
      answer:
        "[AI-Powered Full Stack](/ai-powered-fullstack-training-in-chennai) is built for freshers and developers who want React/Node/MongoDB mastery combined with GitHub Copilot, Cursor, Claude/OpenAI APIs, and modern deployment tooling.",
      highlight: true,
    },
    {
      question: "How is AI-Powered Full Stack different from a classic MERN course?",
      answer:
        "You still master core HTML, CSS, ES6+ JavaScript, React, Express, and MongoDB—then add AI-assisted coding workflows and LLM API integration into real applications.",
    },
    {
      question: "What deployment platforms are practised in this course?",
      answer:
        "You deploy full-stack frontends and APIs using GitHub workflows, Postman API testing, Vercel, and Netlify with live repository demonstrations.",
    },
  ],
  "java-full-stack-development": [
    {
      question: "What backend and frontend stack is taught in Java Full Stack Development?",
      answer:
        "[Java Full Stack Development](/java-full-stack-development-training-in-chennai) combines HTML5, CSS3, JavaScript, Core & Advanced Java, Spring / Spring Boot REST APIs, MySQL/PostgreSQL, GitHub, and Docker fundamentals.",
      highlight: true,
    },
    {
      question: "Who should choose Java Full Stack instead of MERN Stack?",
      answer:
        "Choose [Java Full Stack](/java-full-stack-development-training-in-chennai) if you target banking, enterprise IT services, and Spring Boot microservices roles; choose [MERN Stack](/mern-stack-training-in-chennai) for JavaScript/Node startups and product SaaS roles.",
    },
    {
      question: "Are database queries and REST API integrations included?",
      answer:
        "Yes. Dedicated modules cover relational database modeling, SQL queries, JDBC/JPA persistence, and connecting frontend components to Spring REST endpoints.",
    },
  ],
  angular: [
    {
      question: "What does the Angular Development course in Chennai cover?",
      answer:
        "[Angular Training](/angular-training-in-chennai) covers TypeScript essentials, Angular CLI, components, templates, directives, reactive & template-driven forms, routing guards, services, dependency injection, and RxJS REST API integration.",
      highlight: true,
    },
    {
      question: "Do I need JavaScript knowledge before learning Angular?",
      answer:
        "Basic HTML, CSS, and JavaScript awareness helps, and the initial module introduces TypeScript types and modern ES6 syntax before diving into Angular architecture.",
    },
    {
      question: "Where is Angular commonly used in Chennai's job market?",
      answer:
        "Angular is heavily adopted across enterprise SaaS, fintech portals, and [.NET Angular](/dotnet-angular-training-in-chennai) or Java enterprise engineering teams.",
    },
  ],
  "mean-stack": [
    {
      question: "What technologies are taught in the MEAN Stack course?",
      answer:
        "[MEAN Stack](/mean-stack-training-in-chennai) covers MongoDB, Express.js, Angular with TypeScript/RxJS, and Node.js—teaching you how to design full-stack dashboards and REST APIs.",
      highlight: true,
    },
    {
      question: "How is MEAN Stack different from MERN Stack?",
      answer:
        "MEAN Stack uses Angular (TypeScript enterprise framework) on the frontend, whereas [MERN Stack](/mern-stack-training-in-chennai) uses React. Both share Node.js, Express, and MongoDB on the backend.",
    },
    {
      question: "Is MEAN Stack eligible for Urbancode's career support track?",
      answer:
        "Yes. MEAN Stack includes live projects, technical interview prep, and eligibility for Urbancode's job-guarantee and placement pathways.",
    },
  ],
  "mern-stack": [
    {
      question: "What will I build in Urbancode's MERN Stack course in Chennai?",
      answer:
        "[MERN Stack](/mern-stack-training-in-chennai) teaches MongoDB, Express.js, React, and Node.js—culminating in full-stack CRUD platforms, JWT-authenticated dashboards, and e-commerce projects hosted on GitHub.",
      highlight: true,
    },
    {
      question: "Can non-IT freshers learn MERN Stack from scratch?",
      answer:
        "Yes. The program starts with ES6 JavaScript, DOM/async essentials, and React components before building Express APIs and MongoDB schemas.",
    },
    {
      question: "Does MERN Stack qualify for the 100% job guarantee track?",
      answer:
        "Yes. Learners meeting attendance, capstone review, and mock technical evaluation criteria qualify under our 100% job guarantee pathway.",
    },
  ],
  "microsoft-sharepoint": [
    {
      question: "What does Urbancode's Microsoft SharePoint training cover?",
      answer:
        "[Microsoft SharePoint](/microsoft-sharepoint-training-in-chennai) covers site architecture, document libraries, custom lists, metadata, permissions governance, modern page design, Power Platform integration, and SPFx basics.",
      highlight: true,
    },
    {
      question: "Is SharePoint training meant for administrators or developers?",
      answer:
        "It serves both SharePoint Site Administrators / Power Users and Microsoft 365 Developers extending sites with custom views and automation.",
    },
    {
      question: "How does SharePoint integrate with Power Automate?",
      answer:
        "You learn to trigger automated approval and document-routing workflows whenever list items or files change—pairing well with [Microsoft Power Automate](/microsoft-power-automate-training-in-chennai).",
    },
  ],
  "fullstack-development/react-native": [
    {
      question: "What apps can I build with React Native?",
      answer:
        "[React Native Training](/react-native-app-development-training-in-chennai) teaches you to build cross-platform Android and iOS mobile apps from one React & JavaScript/TypeScript codebase, including navigation, state management, and REST API integration.",
      highlight: true,
    },
    {
      question: "Should I know React.js before starting React Native?",
      answer:
        "Knowing React components, props, and hooks speeds up learning, though trainers briefly revisit React fundamentals before covering mobile navigation and native device APIs.",
    },
    {
      question: "Is React Native taught with Expo or React Native CLI?",
      answer:
        "Sessions guide you through modern React Native tooling, testing on emulators/physical phones, debugging layouts, and preparing production builds.",
    },
  ],
  "app-development/react-native": [
    {
      question: "How does React Native build Android and iOS apps simultaneously?",
      answer:
        "[React Native App Development](/react-native-app-development-training-in-chennai) compiles JavaScript/React UI code into native platform views, saving teams from maintaining separate Swift and Kotlin codebases.",
      highlight: true,
    },
    {
      question: "What state management and backend integration skills are covered?",
      answer:
        "You practise React Hooks, Context/Redux state patterns, screen navigation, AsyncStorage, and fetching authenticated JSON APIs.",
    },
    {
      question: "Are mobile app projects included in the syllabus?",
      answer:
        "Yes. You build multi-screen mobile apps consuming live REST APIs to demonstrate mobile engineering readiness in interviews.",
    },
  ],
  ".net-angular": [
    {
      question: "What technologies are paired in the .NET Angular course?",
      answer:
        "[.NET Angular](/dotnet-angular-training-in-chennai) combines C#, ASP.NET Core Web API, Entity Framework Core, and SQL Server with Angular TypeScript single-page applications and JWT authentication.",
      highlight: true,
    },
    {
      question: "Why is .NET + Angular popular among enterprise IT companies in Chennai?",
      answer:
        "Large enterprise, healthcare, banking, and logistics engineering teams rely heavily on Microsoft .NET Core backends paired with structured Angular frontends.",
    },
    {
      question: "Does this track include database migrations and deployment?",
      answer:
        "Yes. You practise SQL Server schema design, stored procedures, EF Core migrations, and deploying both frontend and backend services.",
    },
  ],
  "react.js": [
    {
      question: "What core React concepts are taught in the 1-month React.js course?",
      answer:
        "[React.js Training](/reactjs-training-in-chennai) covers JSX, reusable components, props & state, React Hooks (`useState`, `useEffect`, custom hooks), React Router, form handling, and REST API fetching.",
      highlight: true,
    },
    {
      question: "What should I know before joining React.js?",
      answer:
        "Comfort with HTML, CSS, and basic JavaScript (arrays, arrow functions, promises) is recommended to get the most out of React.js.",
    },
    {
      question: "What can I learn next after React.js?",
      answer:
        "Many learners add [Next.js Development](/nextjs-development-training-in-chennai) for SSR/full-stack React or expand into the complete [MERN Stack](/mern-stack-training-in-chennai).",
    },
  ],
  "python-full-stack": [
    {
      question: "What frontend and backend tools are covered in Python Full Stack?",
      answer:
        "[Python Full Stack](/python-full-stack-training-in-chennai) covers HTML5, CSS3, Bootstrap, JavaScript, React.js on the frontend, paired with Python, Django, Django REST Framework, MySQL, Git, and Postman on the backend.",
      highlight: true,
    },
    {
      question: "Why choose Django with Python over Node.js for Full Stack?",
      answer:
        "Django comes with built-in ORM, admin panel, authentication, and clean security defaults, making it popular for rapid SaaS backends, internal portals, and Python-friendly AI integrations.",
    },
    {
      question: "Is Python Full Stack beginner-friendly for freshers?",
      answer:
        "Yes. The 3-month syllabus begins with web layout fundamentals and Core Python before building full Django + React capstone projects.",
    },
  ],
  "next.js-development": [
    {
      question: "What makes Next.js different from plain React.js?",
      answer:
        "[Next.js Development](/nextjs-development-training-in-chennai) extends React with App Router file-based routing, Server Components, SSR/SSG SEO rendering, API Route Handlers, and edge-ready full-stack performance.",
      highlight: true,
    },
    {
      question: "Do I learn SSR, SEO metadata, and API integration in Next.js?",
      answer:
        "Yes. The 2-month program progresses from React essentials into Next.js App Router, dynamic metadata, authentication flows, and deploying production apps on Vercel.",
    },
    {
      question: "Who should take the Next.js Development course?",
      answer:
        "Frontend developers, React learners, and full-stack aspirants who want modern production skills demanded by SaaS startups and product teams.",
    },
  ],

  // ── UI/UX Designing ──────────────────────────────────────────────────────
  figma: [
    {
      question: "What UI/UX skills will I learn in the Figma course in Chennai?",
      answer:
        "[Figma Training](/figma-training-in-chennai) covers user flows, wireframing, typography & color systems, auto-layout, reusable components & variants, interactive prototypes, and developer handoff.",
      highlight: true,
    },
    {
      question: "Do I need coding or drawing skills before joining Figma?",
      answer:
        "No coding or artistic sketching experience is needed. Figma focuses on digital interface thinking, layout grids, usability, and interactive design systems.",
    },
    {
      question: "Will I finish with a shareable UI/UX portfolio?",
      answer:
        "Yes. Learners design multi-screen web and mobile app prototypes in Figma ready to showcase on Behance or design portfolios.",
    },
  ],
  photoshop: [
    {
      question: "What does Urbancode's Adobe Photoshop course teach?",
      answer:
        "[Photoshop Training](/photoshop-training-in-chennai) covers layers, masks, retouching, color grading, typography composites, social media creatives, ad banners, and print/web export workflows.",
      highlight: true,
    },
    {
      question: "Who benefits most from Photoshop training in Chennai?",
      answer:
        "Aspiring graphic designers, social media marketers, photographers, freelancers, and digital agency beginners seeking practical visual editing speed.",
    },
    {
      question: "Is Photoshop practiced with real commercial briefs?",
      answer:
        "Yes. Sessions involve hands-on ad posters, product retouching, and brand banner exercises rather than passive tool walkthroughs.",
    },
  ],
  "graphic-design": [
    {
      question: "What design areas are covered in the Graphic Design course?",
      answer:
        "[Graphic Design Training](/graphic-design-training-in-chennai) teaches visual hierarchy, color theory, typography, logo & brand identity design, marketing collaterals, and print/social layouts.",
      highlight: true,
    },
    {
      question: "How is Graphic Design different from UI/UX Design?",
      answer:
        "Graphic design focuses on brand identity, marketing posters, and visual communication, while [UI/UX Design](/figma-training-in-chennai) focuses on interactive software screens and user journeys.",
    },
    {
      question: "Can non-technical graduates start a freelance or agency career in Graphic Design?",
      answer:
        "Yes. With a curated brand-identity and marketing collateral portfolio, beginners can apply for junior designer roles or freelance brand projects.",
    },
  ],
  canva: [
    {
      question: "Why join a guided Canva training program?",
      answer:
        "[Canva Training](/canva-training-in-chennai) goes beyond basic templates—teaching brand kits, custom typography pairing, grid alignment, carousel storytelling, short-form reels/video layouts, and pitch deck design.",
      highlight: true,
    },
    {
      question: "Who should take Urbancode's Canva course in Chennai?",
      answer:
        "Digital marketers, content creators, small-business owners, educators, and social media managers who want fast, consistent brand visuals without steep software learning curves.",
    },
    {
      question: "How long does the Canva course take?",
      answer:
        "The structured Canva track runs over 1 month with practical campaign collateral and presentation deliverables.",
    },
  ],

  // ── Cloud & DevOps ───────────────────────────────────────────────────────
  mulesoft: [
    {
      question: "What is covered in the MuleSoft course in Chennai?",
      answer:
        "Urbancode's [MuleSoft](/mulesoft-training-in-chennai) course covers API-led connectivity, Anypoint Studio, Mule 4 flows, DataWeave transformations, RAML/APIkit, error handling, and CloudHub deployment.",
      highlight: true,
    },
    {
      question: "Who should join MuleSoft training?",
      answer:
        "IT graduates, Java or backend developers, and middleware engineers aiming for enterprise API and integration developer roles.",
    },
    {
      question: "Do I practise DataWeave and REST API specifications?",
      answer:
        "Yes. Hands-on labs focus on designing RAML specs in Design Center, transforming JSON/XML payloads with DataWeave, and deploying integration flows.",
    },
  ],
  "software-ag-webmethods": [
    {
      question: "What skills are taught in Software AG webMethods training?",
      answer:
        "The [Software AG WebMethods](/software-ag-webmethods-training-in-chennai) syllabus covers Integration Server, Flow Services, Designer, JDBC/JMS adapters, REST/SOAP services, Universal Messaging, and debugging workflows.",
      highlight: true,
    },
    {
      question: "Where are Software AG webMethods professionals hired?",
      answer:
        "Enterprise banking, telecom, manufacturing, and global IT consulting teams hire webMethods integration developers for B2B and hybrid middleware architectures.",
    },
    {
      question: "Does the course cover adapter notifications and error handling?",
      answer:
        "Yes. Learners configure JDBC/JMS adapters, publish-subscribe triggers, try-catch exception sequences, and deployment packages.",
    },
  ],
  aws: [
    {
      question: "Which AWS services are covered in Urbancode's AWS course?",
      answer:
        "[AWS Training](/aws-training-in-chennai) covers IAM security, EC2 compute, VPC networking, S3 storage, RDS databases, Load Balancers & Auto Scaling, CloudWatch, and serverless AWS Lambda basics.",
      highlight: true,
    },
    {
      question: "Is the AWS course suitable for freshers in Chennai?",
      answer:
        "Yes. Sessions start with cloud computing fundamentals and Linux basics before deploying multi-tier infrastructure labs on AWS.",
    },
    {
      question: "Can I pair AWS with DevOps tools?",
      answer:
        "Yes. Many learners combine AWS fundamentals with our [AWS & DevOps](/aws-devops-training-in-chennai) or [Kubernetes](/kubernetes-training-in-chennai) & [Terraform](/terraform-training-in-chennai) tracks.",
    },
  ],
  "google-cloud": [
    {
      question: "What services are covered in Google Cloud (GCP) training?",
      answer:
        "[Google Cloud Training](/google-cloud-training-in-chennai) covers GCP IAM & governance, Compute Engine, VPC networking, Cloud Storage, GKE Kubernetes concepts, Cloud SQL, and Cloud Run deployments.",
      highlight: true,
    },
    {
      question: "Who should learn Google Cloud Platform?",
      answer:
        "System admins, developers, and aspiring cloud engineers preparing for multi-cloud or GCP cloud engineer / data roles (pairs well with [Data Engineering with GCP](/data-engineering-with-gcp-training-in-chennai)).",
    },
    {
      question: "Does GCP training include hands-on console and gcloud CLI labs?",
      answer:
        "Yes. You deploy virtual networks, IAM policies, buckets, and containerized services using both the GCP Console and `gcloud` CLI.",
    },
  ],
  "microsoft-azure": [
    {
      question: "What Azure topics are taught in the Microsoft Azure course?",
      answer:
        "[Microsoft Azure Training](/microsoft-azure-training-in-chennai) covers Entra ID (Azure AD) identity & RBAC, Virtual Networks, Azure VMs, Blob Storage, App Services, Azure Monitor, and backup/security essentials.",
      highlight: true,
    },
    {
      question: "Does this align with Azure Administrator (AZ-104) concepts?",
      answer:
        "Yes. The 3-month lab syllabus reinforces core identity, governance, storage, compute, and virtual networking administration skills.",
    },
    {
      question: "Should I pick Azure Administration or Azure Data Engineering?",
      answer:
        "Pick [Microsoft Azure](/microsoft-azure-training-in-chennai) for cloud infrastructure/admin roles; pick [Data Engineering with Microsoft Azure](/data-engineering-with-microsoft-azure-training-in-chennai) for Data Factory, Synapse, Spark, and Databricks.",
    },
  ],
  devops: [
    {
      question: "What CI/CD and container tools are included in DevOps Engineering?",
      answer:
        "[DevOps Training](/devops-training-in-chennai) covers Linux & Git workflows, Jenkins/GitHub Actions CI/CD, Docker containerization, Kubernetes orchestration, Terraform IaC, Ansible basics, and monitoring.",
      highlight: true,
    },
    {
      question: "Do I need developer experience before joining DevOps?",
      answer:
        "No prior software engineering job is needed—we cover Linux, scripting, Git branching, and build pipelines step by step.",
    },
    {
      question: "What real pipelines do learners build during DevOps training?",
      answer:
        "You automate code testing, Docker image builds, container registry pushes, and rolling deployments onto cloud servers.",
    },
  ],
  kubernetes: [
    {
      question: "What Kubernetes topics are taught in Urbancode's 2-month course?",
      answer:
        "[Kubernetes Training](/kubernetes-training-in-chennai) covers Pods, ReplicaSets, Deployments, Services, Ingress routing, ConfigMaps & Secrets, persistent volumes, HPA autoscaling, and cluster troubleshooting.",
      highlight: true,
    },
    {
      question: "Should I know Docker before learning Kubernetes?",
      answer:
        "Basic Docker container image concepts help greatly; the opening module briefly reviews container packaging before scheduling workloads in Kubernetes.",
    },
    {
      question: "Are Helm charts and rolling updates covered?",
      answer:
        "Yes. You practise zero-downtime rolling updates, health probes (liveness/readiness), RBAC policies, and monitoring workloads.",
    },
  ],
  jenkins: [
    {
      question: "What will I learn in the Jenkins CI/CD Automation course?",
      answer:
        "[Jenkins Training](/jenkins-training-in-chennai) covers Jenkins installation, freestyle vs Declarative `Jenkinsfile` pipelines, Git webhooks, Maven/Node build steps, automated test triggers, Docker integration, and deployment agents.",
      highlight: true,
    },
    {
      question: "Who should take a dedicated Jenkins CI/CD course?",
      answer:
        "QA automation engineers (integrating Selenium/Playwright suites), release engineers, and developers automating build-test-deploy pipelines.",
    },
    {
      question: "How long is the Jenkins training program?",
      answer:
        "The focused Jenkins CI/CD program completes in 1.5 months with live pipeline labs.",
    },
  ],
  terraform: [
    {
      question: "What Infrastructure-as-Code concepts are covered in Terraform training?",
      answer:
        "[Terraform Training](/terraform-training-in-chennai) covers HCL syntax, providers, resource provisioning, state files & remote backends, variables, outputs, reusable modules, workspaces, and multi-environment cloud automation.",
      highlight: true,
    },
    {
      question: "Why is Terraform essential for Cloud & DevOps interviews?",
      answer:
        "Modern cloud teams provision VPCs, clusters, and IAM policies reproducibly through Terraform pull requests instead of manual console clicks.",
    },
    {
      question: "Which cloud platform is used for Terraform labs?",
      answer:
        "You practise writing, planning, applying, and modularizing infrastructure on real AWS/cloud environments with state locking best practices.",
    },
  ],

  // ── AI and Data Science ──────────────────────────────────────────────────
  "data-analytics": [
    {
      question: "Is Data Analytics right if I want dashboards and business insights?",
      answer:
        "Yes. [Data Analytics](/data-analytics-training-in-chennai) focuses on Advanced Excel, SQL, Python Pandas analysis, and Power BI / Tableau visualization. Choose [Data Engineering](/data-engineering-with-microsoft-azure-training-in-chennai) if you prefer pipelines and warehouses.",
      highlight: true,
    },
    {
      question: "Can non-IT or commerce graduates succeed in Data Analytics?",
      answer:
        "Yes. B.Com, BBA, MBA, B.Sc, and non-IT graduates regularly transition into Data Analyst and MIS roles because training starts with Excel and SQL before introducing Python.",
    },
    {
      question: "Do learners build Power BI and SQL capstone dashboards?",
      answer:
        "Yes. You write complex SQL joins/window functions and turn business datasets into interactive DAX-powered Power BI dashboards.",
    },
  ],
  "ai-and-data-science/ai-and-ml": [
    {
      question: "What will I learn in the AI & Machine Learning course?",
      answer:
        "[AI and ML](/ai-and-machine-learning-training-in-chennai) covers Python for data science, exploratory data analysis, supervised & unsupervised ML algorithms (Scikit-learn), feature engineering, model evaluation, and introductory Deep Learning / NLP.",
      highlight: true,
    },
    {
      question: "Is heavy math required before joining AI & Machine Learning?",
      answer:
        "High-school math curiosity is enough. Statistics, probability distributions, and linear algebra intuition are taught intuitively alongside Python implementations.",
    },
    {
      question: "What career roles target AI & ML skills?",
      answer:
        "Graduates prepare for Junior Data Scientist, Machine Learning Engineer, AI Associate, and Predictive Analytics Developer roles.",
    },
  ],
  "gen-ai": [
    {
      question: "Do I need advanced coding before joining Generative AI?",
      answer:
        "Basic Python helps, but beginners can start cleanly. [Generative AI](/generative-ai-training-in-chennai) progresses from Python & environment setup into Prompt Engineering, OpenAI/Gemini APIs, LangChain, vector databases, and RAG projects.",
      highlight: true,
    },
    {
      question: "How is Generative AI different from AI and ML?",
      answer:
        "[AI & ML](/ai-and-machine-learning-training-in-chennai) centers on predictive tabular models and statistical learning, while [Generative AI](/generative-ai-training-in-chennai) focuses on Large Language Models, RAG architectures, agent frameworks (CrewAI/LangGraph), and LLM application deployment.",
    },
    {
      question: "Will I build live RAG and agentic AI apps?",
      answer:
        "Yes. You build document Q&A RAG assistants, structured prompt pipelines, and multi-step agent prototypes using LangChain, LlamaIndex, and Hugging Face.",
    },
  ],
  "python-for-data-analyst": [
    {
      question: "What libraries are covered in Python for Data Analytics?",
      answer:
        "[Python for Data Analytics](/python-for-data-analytics-training-in-chennai) covers Python fundamentals, NumPy numerical arrays, Pandas DataFrames, cleaning messy CSV/JSON/Excel files, data aggregation, and Matplotlib visualization.",
      highlight: true,
    },
    {
      question: "How is this different from Core Python?",
      answer:
        "Unlike general-purpose programming, every module in this 2-month track focuses on importing, cleaning, transforming, and summarizing business datasets for analytics workflows.",
    },
    {
      question: "Who should join Python for Data Analytics?",
      answer:
        "Excel analysts, SQL developers, Power BI users, and freshers who want to automate reporting and perform deeper exploratory data analysis.",
    },
  ],
  "power-bi": [
    {
      question: "What skills will I master in Microsoft Power BI training?",
      answer:
        "[Power BI Training](/power-bi-training-in-chennai) covers Power Query ETL transformations, star-schema data modeling, DAX calculated columns & measures, custom visuals, drill-through reports, and Power BI Service publishing.",
      highlight: true,
    },
    {
      question: "Do I need coding knowledge for Power BI?",
      answer:
        "No programming background is needed. Familiarity with Excel tables or basic SQL helps, and DAX formulas are taught from scratch.",
    },
    {
      question: "Can I build executive dashboards in this 1-month Power BI course?",
      answer:
        "Yes. You convert raw sales, finance, or HR datasets into interactive multi-page dashboards with Row-Level Security and scheduled refresh.",
    },
  ],
  tableau: [
    {
      question: "What does Urbancode's Tableau training cover?",
      answer:
        "[Tableau Training](/tableau-training-in-chennai) covers data warehouse & BI concepts, connecting live/extract data sources, calculated fields, LOD expressions, parameter controls, interactive filters, maps, and executive storyboards.",
      highlight: true,
    },
    {
      question: "Should I learn Tableau or Power BI first?",
      answer:
        "Both are top BI tools: Tableau is widely preferred in product analytics and consulting firms for rich visual exploration, while Power BI integrates tightly with Microsoft 365 & Azure stacks.",
    },
    {
      question: "Will I publish dashboards on Tableau Public?",
      answer:
        "Yes. Learners build interactive dashboards and publish portfolio work to Tableau Public to share directly with recruiters.",
    },
  ],
  sas: [
    {
      question: "What modules are covered in the SAS Programming course in Chennai?",
      answer:
        "[SAS Training](/sas-training-in-chennai) covers Base SAS architecture, DATA step processing, importing external files, PROC SORT/MEANS/FREQ/SQL, SAS functions, format/macro basics, and generating clinical or business reports.",
      highlight: true,
    },
    {
      question: "Who should learn SAS in Chennai?",
      answer:
        "Life-science, pharmacy, statistics, and analytics graduates targeting Clinical Data Management / Clinical SAS programming, banking risk analytics, and healthcare reporting roles.",
    },
    {
      question: "Do I need prior coding knowledge for Base SAS?",
      answer:
        "No prior programming is needed. SAS syntax is intuitive and taught step by step with structured datasets.",
    },
  ],
  "r-programming": [
    {
      question: "What is covered in the 2-month R Programming course?",
      answer:
        "[R Programming](/r-programming-training-in-chennai) covers RStudio setup, vectors/matrices/data frames, `dplyr` data manipulation, statistical hypothesis testing, `ggplot2` data visualization, and introductory regression modeling.",
      highlight: true,
    },
    {
      question: "When should I choose R Programming over Python?",
      answer:
        "R excels in academic research, biostatistics, actuarial analysis, and statistical visualization, making it valuable for statistics, economics, and bioinformatics graduates.",
    },
    {
      question: "Are real statistical case studies included?",
      answer:
        "Yes. You clean datasets with Tidyverse tools and create publication-quality charts and statistical summaries in R Markdown.",
    },
  ],
  "data-analyst-with-microsoft-azure": [
    {
      question: "What makes the Azure Data Analyst course different from standard Data Analytics?",
      answer:
        "[Data Analyst with Microsoft Azure](/data-analyst-with-microsoft-azure-training-in-chennai) combines core SQL, Excel, Python, and Power BI with Azure cloud analytics—covering Azure SQL, Azure Data Factory, and cloud dataset orchestration.",
      highlight: true,
    },
    {
      question: "Does this course cover advanced SQL alongside Azure services?",
      answer:
        "Yes. Month 1 establishes deep SQL querying (joins, CTEs, window functions), followed by cloud ingestion and enterprise BI reporting in Power BI.",
    },
    {
      question: "What roles fit Azure Data Analyst graduates?",
      answer:
        "Cloud Data Analyst, BI Developer, Power BI Engineer, and Analytics Consultant positions on Microsoft cloud teams.",
    },
  ],

  // ── Data Engineering ─────────────────────────────────────────────────────
  snowflake: [
    {
      question: "What does the Snowflake course in Chennai cover?",
      answer:
        "[Snowflake](/snowflake-training-in-chennai) covers Snowflake architecture, beginner to advanced SQL, COPY INTO, Snowpipe, streams and tasks, AWS S3 and IAM, dbt, Power BI, Streamlit and Cortex AI, with a theory overview of Apache Airflow. It ends with one end-to-end project.",
      highlight: true,
    },
    {
      question: "How long is Snowflake training, and is it hands-on?",
      answer:
        "The Snowflake program runs for 3–4 weeks with individual mentor support. It has 10 modules and 9 hands-on labs, and every lab builds part of the same retail data project.",
    },
    {
      question: "Who should take the Snowflake course?",
      answer:
        "Aspiring data engineers, SQL developers moving to the cloud, Snowflake developers who want dbt and AWS experience, and IT professionals changing to a data role. Basic SQL helps, and you should be comfortable using a laptop, files and a web browser.",
    },
    {
      question: "What project will I build in the Snowflake course?",
      answer:
        "You build the RetailMart data platform. Files land in AWS S3, Snowpipe loads them into Snowflake, dbt cleans and tests the data, and Power BI and Streamlit show the results. Cortex AI adds sentiment and topics to customer reviews, and the code is stored on GitHub.",
    },
  ],
  "data-engineering-with-microsoft-azure": [
    {
      question: "What tools are covered in Data Engineering with Microsoft Azure?",
      answer:
        "[Data Engineering with Microsoft Azure](/data-engineering-with-microsoft-azure-training-in-chennai) covers SQL, Python, dimensional modeling (Star/Snowflake schema), Azure Data Factory, Azure Synapse Analytics, Apache Spark, PySpark, and Databricks.",
      highlight: true,
    },
    {
      question: "Data Analytics vs Data Engineering—which should I pick?",
      answer:
        "Pick [Data Analytics](/data-analytics-training-in-chennai) for dashboards and reporting; pick [Data Engineering](/data-engineering-with-microsoft-azure-training-in-chennai) to architect ETL/ELT pipelines, data lakes, and warehouse tables at scale.",
    },
    {
      question: "Is SQL and Python taught inside the Azure Data Engineering track?",
      answer:
        "Yes. Month 1 builds SQL and Python fundamentals specifically for data engineering before implementing cloud pipelines in ADF and Databricks.",
    },
  ],
  "data-engineering-with-gcp": [
    {
      question: "What Google Cloud tools are covered in Data Engineering with GCP?",
      answer:
        "[Data Engineering with GCP](/data-engineering-with-gcp-training-in-chennai) covers BigQuery cloud data warehousing, Cloud Storage data lakes, Dataflow / Spark processing, Pub/Sub streaming concepts, and Apache Airflow (Cloud Composer) orchestration.",
      highlight: true,
    },
    {
      question: "Why choose GCP Data Engineering?",
      answer:
        "BigQuery and Apache Airflow are widely adopted across e-commerce, fintech, and AI-driven product companies for serverless SQL analytics and automated DAG pipelines.",
    },
    {
      question: "Are workflow orchestration and Python DAGs practiced?",
      answer:
        "Yes. You write Python-based Airflow DAGs to schedule, monitor, and recover multi-step cloud data pipelines.",
    },
  ],

  // ── Database ─────────────────────────────────────────────────────────────
  "mongodb-database": [
    {
      question: "What does MongoDB NoSQL Database training cover?",
      answer:
        "[MongoDB Database Training](/mongodb-database-training-in-chennai) covers document data modeling, BSON collections, CRUD operations, indexing, schema validation, Aggregation Pipeline frameworks, and Atlas cloud cluster administration.",
      highlight: true,
    },
    {
      question: "Should developers learn MongoDB if they already know SQL?",
      answer:
        "Yes. Modern Node.js ([MERN](/mern-stack-training-in-chennai)/[MEAN](/mean-stack-training-in-chennai)), microservice, and catalog apps rely on MongoDB for flexible JSON-like schemas and high-throughput reads.",
    },
    {
      question: "How does Aggregation Pipeline practice help in interviews?",
      answer:
        "Mastering `$match`, `$group`, `$lookup`, and `$unwind` allows you to handle complex backend analytics directly inside MongoDB.",
    },
  ],
  "mssql-database": [
    {
      question: "What T-SQL skills are taught in the MSSQL Database course?",
      answer:
        "[MSSQL Training](/mssql-database-training-in-chennai) covers SQL Server Management Studio (SSMS), T-SQL querying, joins, subqueries, window functions, stored procedures, triggers, views, and index tuning.",
      highlight: true,
    },
    {
      question: "Who benefits most from Microsoft SQL Server training?",
      answer:
        "Data analysts, Power BI developers, [.NET Angular](/dotnet-angular-training-in-chennai) developers, and database support engineers working in Microsoft-ecosystem companies.",
    },
    {
      question: "Can non-IT beginners learn MSSQL in 1 month?",
      answer:
        "Yes. Training starts from creating tables and basic `SELECT` statements before advancing into joins and stored routines.",
    },
  ],
  "mysql-database": [
    {
      question: "What will I learn in MySQL Database Administration training?",
      answer:
        "[MySQL Training](/mysql-database-training-in-chennai) covers relational ER modeling, normalization, SQL joins, grouping, subqueries, views, stored procedures, user permissions, and backup/restore administration.",
      highlight: true,
    },
    {
      question: "Is MySQL good as a first database skill for freshers?",
      answer:
        "Yes. MySQL is open-source, lightweight, and tested in almost every fresher software developer, QA, and data analyst interview.",
    },
    {
      question: "Does the course pair well with Python, Java, or BI?",
      answer:
        "Yes. Strong SQL query skills in MySQL transfer seamlessly to [Python Full Stack](/python-full-stack-training-in-chennai), [Java Full Stack](/java-full-stack-development-training-in-chennai), and [Data Analytics](/data-analytics-training-in-chennai).",
    },
  ],
  "postgresql-database": [
    {
      question: "What makes PostgreSQL training valuable for developers and data engineers?",
      answer:
        "[PostgreSQL Training](/postgresql-database-training-in-chennai) teaches relational SQL, CTEs, window functions, JSONB semi-structured data, indexing strategies, PL/pgSQL functions, and database performance essentials.",
      highlight: true,
    },
    {
      question: "Why are startups and AI platforms adopting PostgreSQL?",
      answer:
        "PostgreSQL supports strict ACID compliance alongside JSONB, full-text search, and vector extensions (`pgvector`), making it a go-to backend database.",
    },
    {
      question: "Is prior SQL experience required to join PostgreSQL?",
      answer:
        "No prior SQL experience is required—core table operations and querying are taught from the ground up.",
    },
  ],

  // ── Software Testing ─────────────────────────────────────────────────────
  java: [
    {
      question: "How is Core Java for Software Testing different from Java Full Stack?",
      answer:
        "[Core Java for Software Testing](/java-for-software-testing-training-in-chennai) focuses specifically on the Java OOP, Collections, Exception Handling, and File I/O concepts required to write clean [Selenium](/selenium-training-in-chennai) automation frameworks.",
      highlight: true,
    },
    {
      question: "Can manual QA testers with zero coding experience learn Java here?",
      answer:
        "Yes. Trainers break down loops, objects, lists, maps, and strings slowly using QA automation examples rather than heavy backend theory.",
    },
    {
      question: "What comes right after Core Java for Testing?",
      answer:
        "Learners move seamlessly into Selenium WebDriver, TestNG, Page Object Model frameworks, or our full [Automation Testing](/automation-testing-training-in-chennai) track.",
    },
  ],
  selenium: [
    {
      question: "Can manual testers or non-IT freshers join the Selenium course?",
      answer:
        "Yes. [Selenium Training](/selenium-training-in-chennai) guides freshers and manual QA testers through WebDriver architecture, XPath/CSS locators, waits, TestNG suites, and Page Object Model (POM) frameworks.",
      highlight: true,
    },
    {
      question: "Do we practice Maven, Git, and cross-browser Selenium execution?",
      answer:
        "Yes. You organize automation tests with Maven, handle alerts/frames/windows, generate test reports, and run automated regression suites.",
    },
    {
      question: "Should I learn Selenium or Playwright first?",
      answer:
        "[Selenium](/selenium-training-in-chennai) dominates enterprise Java QA stacks, while [Playwright](/playwright-training-in-chennai) leads modern JS/TS E2E testing. Learning either (or both via [Automation Testing](/automation-testing-training-in-chennai)) makes your QA profile versatile.",
    },
  ],
  playwright: [
    {
      question: "Why is Playwright in high demand for QA Automation in Chennai?",
      answer:
        "[Playwright Training](/playwright-training-in-chennai) teaches auto-waiting locators, fast headless cross-browser execution, UI + API testing via `APIRequestContext`, trace viewer debugging, and CI execution.",
      highlight: true,
    },
    {
      question: "What programming language is used in Urbancode's Playwright course?",
      answer:
        "Playwright is taught with modern JavaScript / TypeScript so you write reliable, strongly typed Page Object Model tests with zero flaky sleep waits.",
    },
    {
      question: "Does Playwright replace Postman for API automation?",
      answer:
        "Playwright's built-in API testing complements Postman—allowing you to seed test data via REST APIs and verify UI states in the exact same test suite.",
    },
  ],
  typescript: [
    {
      question: "Why learn TypeScript specifically for Test Automation?",
      answer:
        "[TypeScript for Test Automation](/typescript-training-in-chennai) teaches static typing, interfaces, async/await, unit testing, and integration patterns needed to build scalable Playwright, Cypress, and Jest test suites.",
      highlight: true,
    },
    {
      question: "Do I need JavaScript before starting TypeScript?",
      answer:
        "Basic JS awareness helps, and the opening lessons revisit modern JavaScript syntax alongside TypeScript compiler setup and type safety.",
    },
    {
      question: "Who should take the 1-month TypeScript testing track?",
      answer:
        "Manual QA engineers moving into Playwright automation and JavaScript developers adding structured automated unit and integration tests.",
    },
  ],

  // ── Networking & Cybersecurity ───────────────────────────────────────────
  ccna: [
    {
      question: "What networking modules are taught in Urbancode's CCNA course?",
      answer:
        "[CCNA Training](/ccna-training-in-chennai) covers OSI/TCP-IP models, IPv4/IPv6 addressing & subnetting, VLANs & STP switching, OSPF routing, ACL security, NAT, and network troubleshooting labs.",
      highlight: true,
    },
    {
      question: "Do we use Cisco Packet Tracer and lab simulations?",
      answer:
        "Yes. Every networking topic is reinforced with hands-on router and switch configuration topologies using Cisco Packet Tracer.",
    },
    {
      question: "What job roles are open after CCNA training?",
      answer:
        "Network Engineer, NOC Engineer, L1/L2 Technical Support Engineer, and Infrastructure Administrator—plus strong preparation for [Cybersecurity](/cybersecurity-training-in-chennai).",
    },
  ],
  cybersecurity: [
    {
      question: "What security skills are covered in the Cybersecurity course in Chennai?",
      answer:
        "[Cybersecurity Training](/cybersecurity-training-in-chennai) covers threat landscapes, network & firewall defense, vulnerability assessment, Wireshark traffic analysis, SIEM/SOC monitoring fundamentals, and security hardening.",
      highlight: true,
    },
    {
      question: "Do I need programming experience before joining Cybersecurity?",
      answer:
        "No prior coding is required. Computer networking basics, Linux command-line fluency, and security concepts are introduced progressively.",
    },
    {
      question: "What entry-level cybersecurity roles can learners target?",
      answer:
        "SOC Analyst (Tier 1), Junior Security Analyst, Information Security Associate, and Network Security Support roles.",
    },
  ],
  "ethical-hacking": [
    {
      question: "What practical penetration testing phases are covered in Ethical Hacking?",
      answer:
        "[Ethical Hacking Training](/ethical-hacking-training-in-chennai) covers reconnaissance & OSINT, Nmap scanning & enumeration, OWASP Top 10 web vulnerabilities (Burp Suite), Metasploit basics, Kali Linux workflows, and responsible vulnerability reporting.",
      highlight: true,
    },
    {
      question: "Are labs executed in safe virtual environments?",
      answer:
        "Yes. All scanning, packet inspection, and vulnerability testing exercises run strictly inside isolated Kali Linux and practice VM labs for ethical defense training.",
    },
    {
      question: "How is Ethical Hacking different from general Cybersecurity?",
      answer:
        "Ethical Hacking focuses on offensive authorized penetration testing to uncover flaws before attackers do, whereas defensive cybersecurity covers SOC monitoring, policies, and firewall hardening.",
    },
  ],

  // ── Digital Marketing ────────────────────────────────────────────────────
  seo: [
    {
      question: "What SEO skills will I practise in Urbancode's SEO course in Chennai?",
      answer:
        "[SEO Training](/seo-training-in-chennai) covers keyword research, search intent mapping, technical site audits, on-page structure, Core Web Vitals basics, Google Search Console, GA4 analytics, and local Chennai SEO.",
      highlight: true,
    },
    {
      question: "Do I learn AI-ready SEO and content strategy?",
      answer:
        "Yes. Modules include semantic topic clusters, structured schema basics, and writing helpful landing pages aligned with modern search engines.",
    },
    {
      question: "Who should join the 1-month SEO program?",
      answer:
        "Students, content writers, freelancers, business founders, and aspiring digital marketers aiming for SEO Executive or Growth Marketing roles.",
    },
  ],
  "social-media-management": [
    {
      question: "What platforms and workflows are taught in Social Media Management?",
      answer:
        "[Social Media Management](/social-media-management-training-in-chennai) teaches brand positioning, Instagram/Facebook/YouTube/LinkedIn content calendars, reels & creative scripting, community engagement, and engagement analytics.",
      highlight: true,
    },
    {
      question: "How is this different from paid Meta Ads training?",
      answer:
        "Social Media Management focuses on organic brand storytelling, content calendars, and audience growth, whereas [Meta Campaigns](/meta-campaigns-training-in-chennai) centers on paid Ads Manager lead and conversion funnels.",
    },
    {
      question: "Can freelancers or small-business owners take this course?",
      answer:
        "Yes. You build a full monthly content calendar and reporting playbook applicable immediately to client brands or your own business.",
    },
  ],
  "linkedin-marketing-and-personal-branding": [
    {
      question: "What will I optimize in the LinkedIn Marketing & Personal Branding course?",
      answer:
        "[LinkedIn Marketing](/linkedin-marketing-and-personal-branding-training-in-chennai) covers profile & headline SEO, authority content frameworks, B2B lead outreach, company page growth, and LinkedIn Campaign Manager fundamentals.",
      highlight: true,
    },
    {
      question: "Is this course useful for B2B marketers, founders, and job seekers?",
      answer:
        "Yes. Both job seekers aiming to attract recruiters and B2B marketers / consultants building inbound pipeline benefit from structured LinkedIn positioning.",
    },
    {
      question: "What measurable habits do learners build in this 1-month course?",
      answer:
        "You revamp your LinkedIn profile live, craft multi-format thought-leadership posts, and design a repeatable weekly outreach and analytics cadence.",
    },
  ],
  "meta-campaigns": [
    {
      question: "What Meta Ads skills are taught in the Meta Campaigns course?",
      answer:
        "[Meta Campaigns](/meta-campaigns-training-in-chennai) covers Meta Business Suite, Ads Manager campaign structure, Pixel & conversion tracking, custom/lookalike audiences, A/B creative testing, and ROAS/CPL optimization.",
      highlight: true,
    },
    {
      question: "Do we learn Facebook and Instagram lead-generation campaigns?",
      answer:
        "Yes. You configure awareness, traffic, instant lead forms, WhatsApp click-to-chat, and conversion campaigns with budget pacing best practices.",
    },
    {
      question: "Who should join Meta Campaigns training in Chennai?",
      answer:
        "Performance marketers, D2C founders, agencies, and digital marketing graduates looking to specialize in paid social media advertising.",
    },
  ],

  // ── Healthcare ───────────────────────────────────────────────────────────
  "medical-coding": [
    {
      question: "Do I need a medical degree for Medical Coding?",
      answer:
        "No MBBS is required. Graduates from life sciences, nursing, pharmacy, biotechnology, and allied health streams commonly pursue [Medical Coding](/medical-coding-training-in-chennai).",
      highlight: true,
    },
    {
      question: "Which coding classification systems are taught in Medical Coding?",
      answer:
        "Training covers medical terminology, human anatomy & physiology, ICD-10-CM diagnosis coding, CPT procedural coding, HCPCS Level II supplies/services, and compliance guidelines.",
    },
    {
      question: "What careers follow Medical Coding training in Chennai?",
      answer:
        "Healthcare BPOs and Revenue Cycle Management (RCM) firms hire certified trainees as Junior Medical Coders, Trainee Coders, and Clinical Coding Analysts.",
    },
  ],
  "medical-billing": [
    {
      question: "How is Medical Billing different from Medical Coding?",
      answer:
        "While coding translates clinical notes into ICD-10/CPT codes, [Medical Billing](/medical-billing-training-in-chennai) focuses on the complete US Healthcare Revenue Cycle Management (RCM) process—insurance verification, claim submission, AR follow-up, and denial management.",
      highlight: true,
    },
    {
      question: "Who is eligible for Medical Billing & RCM training?",
      answer:
        "Any graduate with strong English comprehension and computer familiarity can learn Medical Billing and RCM workflows; life-science backgrounds are not mandatory.",
    },
    {
      question: "Are real claim forms and denial scenarios discussed?",
      answer:
        "Yes. Sessions walk through CMS-1500/UB-04 claim elements, EOB/ERA reading, rejection vs denial analysis, and payer calling basics.",
    },
  ],

  // ── Languages & Communication ────────────────────────────────────────────
  "ielts-general-training": [
    {
      question: "Who needs IELTS General Training instead of IELTS Academic?",
      answer:
        "[IELTS General Training](/ielts-general-training-in-chennai) is tailored for skilled immigration, PR pathways, work visas, and secondary training rather than university degree admissions (see [IELTS Coaching](/ielts-coaching-in-chennai) for Academic).",
      highlight: true,
    },
    {
      question: "How is IELTS General Training different in Reading and Writing?",
      answer:
        "While Listening and Speaking match Academic, General Training Reading uses workplace/everyday passages and Writing Task 1 involves formal, semi-formal, or informal letters rather than charts.",
    },
    {
      question: "Do sessions include mock Speaking interviews and Writing feedback?",
      answer:
        "Yes. Trainers evaluate letters, Task 2 essays, and mock Speaking interviews against official IELTS band descriptors.",
    },
  ],
  "english-language": [
    {
      question: "What levels are covered in Urbancode's 3-month English Language program?",
      answer:
        "[English Language Training](/english-language-training-in-chennai) progresses through Beginner foundations, Intermediate fluency, and Advanced workplace articulation—covering grammar accuracy, vocabulary, comprehension, and spoken confidence.",
      highlight: true,
    },
    {
      question: "Can Tamil-medium or regional-medium students learn comfortably?",
      answer:
        "Yes. Trainers provide supportive bilingual guidance initially while creating daily English conversation practice inside small batches.",
    },
    {
      question: "How does this compare to 1-month Spoken English?",
      answer:
        "The 3-month track offers deeper structured progression from core grammar to advanced conversation and writing, whereas [Spoken English](/spoken-english-training-in-chennai) is a focused 1-month speaking fluency sprint.",
    },
  ],
  "corporate-communication": [
    {
      question: "What workplace skills are covered in Corporate Communication?",
      answer:
        "[Corporate Communication](/corporate-communication-training-in-chennai) teaches business email etiquette, crisp status reporting, meeting participation, client presentation delivery, executive body language, and conflict-free workplace articulation.",
      highlight: true,
    },
    {
      question: "Who should join Corporate Communication training in Chennai?",
      answer:
        "IT professionals, team leads, final-year job seekers, and client-facing specialists preparing for technical interviews, stakeholder calls, or leadership growth.",
    },
    {
      question: "Are live role-plays and presentation reviews included?",
      answer:
        "Yes. Every participant practices real meeting simulations, email rewrites, and mini-presentations with personalized trainer feedback.",
    },
  ],
  "spoken-english": [
    {
      question: "What will I practise in the 1-month Spoken English course?",
      answer:
        "[Spoken English Training](/spoken-english-training-in-chennai) focuses on everyday sentence construction, essential tenses, natural pronunciation, practical vocabulary, and daily speaking drills to eliminate hesitation.",
      highlight: true,
    },
    {
      question: "Is Spoken English taught in small interactive groups?",
      answer:
        "Yes. Small-batch classroom sessions in Velachery, Pallikaranai, Tirunelveli and live online give every learner active speaking time each class.",
    },
    {
      question: "Can beginners who hesitate to speak English join?",
      answer:
        "Yes. Supportive trainers help you move past translation hesitation and speak naturally in interviews, college, and daily conversations.",
    },
  ],

  // ── Kidz Space ───────────────────────────────────────────────────────────
  "junior-web-development": [
    {
      question: "What do school students build in Junior Web Development?",
      answer:
        "[Junior Web Development](/junior-web-development-kids-training-in-chennai) introduces kids to how websites work—helping them design colorful HTML pages, style layouts with CSS, and add fun interactive JavaScript elements.",
      highlight: true,
    },
    {
      question: "What age group is Junior Web Development ideal for?",
      answer:
        "It is designed for curious school students (typically ages 9–15) who enjoy creative technology and building visual mini-websites.",
    },
    {
      question: "Do kids need any prior coding knowledge?",
      answer:
        "No prior coding is required. Patient mentors break tags, colors, and simple scripts into engaging step-by-step projects.",
    },
  ],
  "python-core": [
    {
      question: "How is Python Core taught to kids in Urbancode Kidz Space?",
      answer:
        "[Python Coding for Kids](/python-core-kids-training-in-chennai) introduces coding through interactive number games, word puzzles, conditionals, loops, and logic challenges rather than boring syntax drills.",
      highlight: true,
    },
    {
      question: "Why start kids with Python early?",
      answer:
        "Python reads almost like plain English, helping school students build strong computational logic they can carry into school CS exams and AI projects.",
    },
    {
      question: "What comes after Python Core for Kids?",
      answer:
        "Students progress into [Advanced Python for Kids](/advanced-python-kids-training-in-chennai) or [AI & Machine Learning for Kids](/ai-and-ml-kids-training-in-chennai).",
    },
  ],
  "kidz-space/advanced-python": [
    {
      question: "What do kids learn in Advanced Python for Kids?",
      answer:
        "[Advanced Python for Kids](/advanced-python-kids-training-in-chennai) builds on Python basics with lists, tuples, dictionaries, reusable functions, modular games, and structured logical problem-solving.",
      highlight: true,
    },
    {
      question: "Should my child complete Python Core first?",
      answer:
        "Familiarity with basic variables, `if/else` decisions, and `for/while` loops is helpful—either via [Python Core for Kids](/python-core-kids-training-in-chennai) or school Python basics.",
    },
    {
      question: "Are projects showcased to parents?",
      answer:
        "Yes. Students build interactive mini-applications and present their final coding showcase with completion certificates.",
    },
  ],
  "c-programming": [
    {
      question: "What fundamentals do students learn in C Programming for Kids?",
      answer:
        "[C Programming for Kids](/c-programming-kids-training-in-chennai) teaches how computers follow step-by-step instructions—covering variables, input/output, conditions, loops, and logical puzzles.",
      highlight: true,
    },
    {
      question: "Why is C Programming helpful for middle and high school students?",
      answer:
        "Learning C strengthens foundational logic behind ICSE/CBSE/State Board computer science concepts and builds discipline for future C++, Java, and Python coding.",
    },
    {
      question: "Are sessions hands-on with mentor supervision?",
      answer:
        "Yes. Mentors guide students live line-by-line in small batches so kids understand *why* code works instead of memorizing programs.",
    },
  ],
  "cpp-programming": [
    {
      question: "What is covered in C++ Programming for Kids?",
      answer:
        "[C++ Programming for Kids](/cpp-programming-kids-training-in-chennai) covers C++ variables, operators, conditional logic, loops, functions, arrays, and introductory object-oriented thinking.",
      highlight: true,
    },
    {
      question: "Does C++ help high-school students preparing for coding competitions or Class 11/12 CS?",
      answer:
        "Yes. Strong C++ fundamentals build analytical speed for school practicals, coding olympiads, and university engineering readiness.",
    },
    {
      question: "Can beginners join C++ without learning C first?",
      answer:
        "Yes. The curriculum starts with C++ fundamentals cleanly so school beginners can follow right away.",
    },
  ],
  "sql-for-kids": [
    {
      question: "What do students learn in SQL Databases for Kids?",
      answer:
        "[SQL for Kids](/sql-for-kids-training-in-chennai) introduces how apps store information in tables—teaching kids to create fun tables, sort records, filter clues, and solve data-detective queries.",
      highlight: true,
    },
    {
      question: "Isn't SQL too advanced for school kids?",
      answer:
        "Not at all! Basic SQL queries read like natural English (`SELECT`, `WHERE`, `ORDER BY`), making it intuitive and enjoyable when taught with relatable datasets like games, sports, and school catalogs.",
    },
    {
      question: "Is prior coding required for SQL for Kids?",
      answer:
        "No prior coding is needed—curious school students can start immediately and earn a project certificate.",
    },
  ],
  "graphic-designing": [
    {
      question: "What creative projects do kids create in Graphic Design for Kids?",
      answer:
        "[Graphic Design for Kids](/graphic-designing-kids-training-in-chennai) guides students through color harmony, layout balance, shapes, posters, greeting cards, custom icons, and personal logo projects.",
      highlight: true,
    },
    {
      question: "What age group enjoys Graphic Design for Kids?",
      answer:
        "School students ages 8–15 who love visual creativity, drawing, storytelling, or digital crafts thrive in this hands-on 1-month course.",
    },
    {
      question: "Do kids need paid design software at home?",
      answer:
        "No. Mentors introduce beginner-friendly, accessible design tools so students can keep practising safely from home.",
    },
  ],
  "kidz-space/ai-and-ml": [
    {
      question: "How is AI & Machine Learning taught to kids at Urbancode?",
      answer:
        "[AI & ML for Kids](/ai-and-ml-kids-training-in-chennai) explains how smart assistants, image classifiers, and recommendation apps work through fun visual demos, pattern games, and age-friendly data projects.",
      highlight: true,
    },
    {
      question: "Do kids need advanced math for the AI & ML for Kids track?",
      answer:
        "No complex calculus is required. Over 3 engaging months, mentors explain logic, training data, and real-world AI safety in plain, kid-friendly concepts.",
    },
    {
      question: "What will students showcase after completing the 3-month AI track?",
      answer:
        "Students complete interactive beginner AI mini-projects and present their work to parents alongside their completion certificate.",
    },
  ],

  // ── CRM, App Dev & Automation ────────────────────────────────────────────
  "salesforce-administrator": [
    {
      question: "Is Salesforce Administrator a good no-code IT career choice?",
      answer:
        "Yes. [Salesforce Administrator](/salesforce-administrator-training-in-chennai) teaches CRM objects, page layouts, user security profiles, validation rules, Flows automation, and executive reports/dashboards without heavy coding.",
      highlight: true,
    },
    {
      question: "Who should join Salesforce Admin training in Chennai?",
      answer:
        "Non-IT graduates, BPO/operations executives, MBA graduates, and IT freshers looking to enter enterprise cloud CRM administration.",
    },
    {
      question: "Does this cover Salesforce Flows and Lightning App Builder?",
      answer:
        "Yes. You build declarative business automations with Flow Builder, custom Lightning apps, approval processes, and security sharing models.",
    },
  ],
  "salesforce-developer": [
    {
      question: "What programming skills are covered in Salesforce Developer training?",
      answer:
        "[Salesforce Developer](/salesforce-developer-training-in-chennai) progresses from core CRM data modeling into Apex object-oriented programming, SOQL/SOSL queries, Triggers, Lightning Web Components (LWC), and REST integrations.",
      highlight: true,
    },
    {
      question: "Do I need Salesforce Admin basics before learning Salesforce Development?",
      answer:
        "Understanding CRM objects, relationships, and security helps—so the opening modules review Salesforce Administration essentials before writing Apex and LWC.",
    },
    {
      question: "What career roles target Apex & LWC skills?",
      answer:
        "IT services and consulting companies across Chennai actively hire Salesforce Developers, CRM Technical Consultants, and LWC Engineers.",
    },
  ],
  "microsoft-power-automate": [
    {
      question: "Do I need coding experience for Microsoft Power Automate?",
      answer:
        "Heavy coding is not required. [Microsoft Power Automate](/microsoft-power-automate-training-in-chennai) teaches cloud flows, connectors, triggers, approval loops, expressions, and Microsoft 365 workflow automation.",
      highlight: true,
    },
    {
      question: "What real business workflows will I automate?",
      answer:
        "You automate Outlook email alerts, SharePoint document approvals, Excel/Teams notifications, and scheduled data-sync workflows.",
    },
    {
      question: "How long does Power Automate training take?",
      answer:
        "The practical Power Automate program runs over 1.5 months with real business automation scenarios.",
    },
  ],
};

/** Map course slug → FAQ category key inside categoryFaqs */
const COURSE_FAQ_KEY = {
  "mern-stack": "fullstack-development",
  "ai-powered-fullstack": "fullstack-development",
  "mean-stack": "fullstack-development",
  "dotnet-angular": "fullstack-development",
  "java-full-stack-development": "fullstack-development",
  "next.js-development": "fullstack-development",
  "python-full-stack": "fullstack-development",
  "react-native": "fullstack-development",
  "data-analytics": "ai-and-data-science",
  "data-analyst-with-microsoft-azure": "ai-and-data-science",
  "gen-ai": "ai-and-data-science",
  "ai-and-ml": "ai-and-data-science",
  aws: "cloud-and-devops",
  selenium: "software-testing",
  playwright: "software-testing",
  "microsoft-power-automate": "automation",
  "core-java": "programming-languages",
  "core-python": "programming-languages",
  "advanced-python": "programming-languages",
};

function toQaPairs(list) {
  return (list || []).map((item) => ({
    q: item.q || item.question,
    a: item.a || item.answer,
    question: item.question || item.q,
    answer: item.answer || item.a,
    highlight: item.highlight,
  }));
}

export function getCategoryFaqList(categorySlug) {
  const key = categorySlug && categoryFaqs[categorySlug] ? categorySlug : "default";
  return toQaPairs(categoryFaqs[key] || categoryFaqs.default);
}

export function getCourseFaqList({
  courseSlug,
  categorySlug,
  courseTitle,
  coursePath,
  duration = "",
  modules = [],
}) {
  // `courseTitle` is the display name used in the copy. It is not always the
  // title the route table is keyed on (e.g. "Angular Development" vs "Angular"),
  // so callers pass the real course path; fall back to the course slug.
  const courseHref =
    coursePath ||
    (categorySlug && courseSlug
      ? getCoursePath(categorySlug, courseSlug)
      : "/courses-categories");
  const courseLabel = courseTitle || "this course";
  const courseLink = `[${courseLabel}](${courseHref})`;
  const isKids = categorySlug === "kidz-space";

  // 1. Collision-safe bespoke lookup (`categorySlug/courseSlug` first, then `courseSlug`)
  const compositeKey = categorySlug && courseSlug ? `${categorySlug}/${courseSlug}` : "";
  const priorityFaqs =
    (compositeKey && COURSE_SPECIFIC_FAQS[compositeKey]) ||
    COURSE_SPECIFIC_FAQS[courseSlug] ||
    [];

  // 2. Dynamic curriculum + duration FAQs tailored to this exact course's data
  const cleanModules = (Array.isArray(modules) ? modules : [])
    .map((m) => String(m || "").trim())
    .filter(Boolean)
    .slice(0, 4);

  const dynamicFaqs = [];

  if (cleanModules.length > 0) {
    dynamicFaqs.push({
      question: `What core modules are included in ${courseLabel} at Urbancode?`,
      answer: `${courseLink} starts with ${cleanModules.join(", ")} and progresses through guided hands-on exercises and practical assessments.`,
    });
  }

  const cleanDuration = String(duration || "").trim();
  const durationCopy = cleanDuration
    ? `${courseLink} is a ${cleanDuration} program`
    : `${courseLink} offers flexible batch schedules`;

  dynamicFaqs.push({
    question: `What is the duration and batch schedule for ${courseLabel} in ${chennai}?`,
    answer: isKids
      ? `${durationCopy} available with after-school and weekend kid-friendly sessions in Velachery, Pallikaranai, Tirunelveli, and live online. You can also [book a free demo](/book-demo).`
      : `${durationCopy} with weekday, weekend, and fast-track options offline at Velachery, Pallikaranai (${chennai}) and Tirunelveli, plus live online batches across ${tn}. [Book a free demo](/book-demo) to check upcoming batch dates.`,
  });

  dynamicFaqs.push({
    question: isKids
      ? `Are projects and certificates included for ${courseLabel}?`
      : `Does ${courseLabel} include projects, mentorship, and placement support?`,
    answer: isKids
      ? `Yes. Students work with patient mentors in Tamil and English, showcase fun hands-on mini-projects to parents, and earn a completion certificate.`
      : `Yes. ${courseLink} includes mentor-reviewed practical projects in Tamil/English, [internship](/internship) opportunities subject to performance, mock technical interviews, and placement assistance.`,
  });

  // 3. Category extra QAs for page 2 depth (deduplicated against priorityFaqs)
  const categoryKey =
    COURSE_FAQ_KEY[courseSlug] ||
    (categoryFaqs[categorySlug] ? categorySlug : "default");
  const categoryPool = categoryFaqs[categoryKey] || categoryFaqs.default;
  const seenQuestions = new Set(
    [...priorityFaqs, ...dynamicFaqs].map((x) => (x.question || x.q || "").toLowerCase())
  );
  const categoryExtra = categoryPool
    .filter((item) => !seenQuestions.has((item.question || item.q || "").toLowerCase()))
    .slice(0, 2);

  return toQaPairs([...priorityFaqs, ...dynamicFaqs, ...categoryExtra]);
}
