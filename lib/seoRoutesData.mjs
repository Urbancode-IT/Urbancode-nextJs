/**
 * Pure JS single source of truth for Urbancode root SEO endpoints,
 * search-friendly display names, and legacy 301 redirect mappings.
 * Zero JSX/DOM/Next-alias imports so next.config.mjs can import it directly.
 */

export const CATEGORY_SEO_ROUTES = [
  {
    key: "Fullstack Development",
    displayName: "Full Stack Development",
    oldSlug: "fullstack-development",
    seoSlug: "full-stack-development-course-in-chennai",
  },
  {
    key: "Programming Languages",
    displayName: "Programming Languages",
    oldSlug: "programming-languages",
    seoSlug: "programming-languages-course-in-chennai",
  },
  {
    key: "AI and Data Science",
    displayName: "AI & Data Science",
    oldSlug: "ai-and-data-science",
    seoSlug: "ai-and-data-science-course-in-chennai",
  },
  {
    key: "Data Engineering",
    displayName: "Data Engineering",
    oldSlug: "data-engineering",
    seoSlug: "data-engineering-course-in-chennai",
  },
  {
    key: "Cloud and DevOps",
    displayName: "Cloud Computing & DevOps",
    oldSlug: "cloud-and-devops",
    seoSlug: "cloud-computing-and-devops-course-in-chennai",
  },
  {
    key: "Software Testing",
    displayName: "Software Testing",
    oldSlug: "software-testing",
    seoSlug: "software-testing-course-in-chennai",
  },
  {
    key: "UI UX Designing",
    displayName: "UI/UX Designing",
    oldSlug: "ui-ux-designing",
    seoSlug: "ui-ux-designing-course-in-chennai",
  },
  {
    key: "Database",
    displayName: "Database Management",
    oldSlug: "database",
    seoSlug: "database-management-course-in-chennai",
  },
  {
    key: "Net Working",
    displayName: "Networking & Cybersecurity",
    oldSlug: "net-working",
    seoSlug: "networking-and-cybersecurity-course-in-chennai",
  },
  {
    key: "Digital Marketing",
    displayName: "Digital Marketing",
    oldSlug: "digital-marketing",
    seoSlug: "digital-marketing-course-in-chennai",
  },
  {
    key: "Health Care",
    displayName: "Healthcare & Medical Coding",
    oldSlug: "health-care",
    seoSlug: "healthcare-and-medical-coding-course-in-chennai",
  },
  {
    key: "CRM",
    displayName: "Salesforce & CRM",
    oldSlug: "crm",
    seoSlug: "salesforce-and-crm-course-in-chennai",
  },
  {
    key: "App Development",
    displayName: "Mobile App Development",
    oldSlug: "app-development",
    seoSlug: "mobile-app-development-course-in-chennai",
  },
  {
    key: "Automation",
    displayName: "Microsoft Power Platform & Automation",
    oldSlug: "automation",
    seoSlug: "microsoft-power-platform-automation-course-in-chennai",
  },
  {
    key: "Languages",
    displayName: "Spoken English & Foreign Languages",
    oldSlug: "languages",
    seoSlug: "english-and-foreign-languages-course-in-chennai",
  },
  {
    key: "Kidz Space",
    displayName: "Kids Coding Courses",
    oldSlug: "kidz-space",
    seoSlug: "kids-coding-course-in-chennai",
  },
];

export const COURSE_SEO_ROUTES = [
  // Programming Languages
  {
    oldCategorySlug: "programming-languages",
    oldCourseSlugs: ["sap-abap"],
    seoSlug: "sap-abap-training-in-chennai",
    displayName: "SAP ABAP",
  },
  {
    oldCategorySlug: "programming-languages",
    oldCourseSlugs: ["core-java"],
    seoSlug: "core-java-training-in-chennai",
    displayName: "Core Java",
  },
  {
    oldCategorySlug: "programming-languages",
    oldCourseSlugs: ["advanced-java"],
    seoSlug: "advanced-java-training-in-chennai",
    displayName: "Advanced Java",
  },
  {
    oldCategorySlug: "programming-languages",
    oldCourseSlugs: ["core-python"],
    seoSlug: "core-python-training-in-chennai",
    displayName: "Core Python",
  },
  {
    oldCategorySlug: "programming-languages",
    oldCourseSlugs: ["advanced-python"],
    seoSlug: "advanced-python-training-in-chennai",
    displayName: "Advanced Python",
  },
  {
    oldCategorySlug: "programming-languages",
    oldCourseSlugs: ["c-and-cpp-programming", "c-and-c++-programming"],
    seoSlug: "c-and-cpp-programming-training-in-chennai",
    displayName: "C & C++ Programming",
  },
  {
    oldCategorySlug: "programming-languages",
    oldCourseSlugs: ["data-structures-and-algorithms-(dsa)", "data-structures-and-algorithms-dsa", "data-structures-and-algorithms"],
    seoSlug: "data-structures-and-algorithms-training-in-chennai",
    displayName: "Data Structures & Algorithms (DSA)",
  },
  {
    oldCategorySlug: "programming-languages",
    oldCourseSlugs: ["html-and-css"],
    seoSlug: "html-and-css-training-in-chennai",
    displayName: "HTML & CSS Web Design",
  },

  // Fullstack Development
  {
    oldCategorySlug: "fullstack-development",
    oldCourseSlugs: ["ai-software-engineering"],
    seoSlug: "ai-software-engineering-training-in-chennai",
    displayName: "AI Software Engineering",
  },
  {
    oldCategorySlug: "fullstack-development",
    oldCourseSlugs: ["ai-powered-fullstack"],
    seoSlug: "ai-powered-fullstack-training-in-chennai",
    displayName: "AI-Powered Full Stack",
  },
  {
    oldCategorySlug: "fullstack-development",
    oldCourseSlugs: ["java-full-stack-development"],
    seoSlug: "java-full-stack-development-training-in-chennai",
    displayName: "Java Full Stack Development",
  },
  {
    oldCategorySlug: "fullstack-development",
    oldCourseSlugs: ["angular"],
    seoSlug: "angular-training-in-chennai",
    displayName: "Angular Development",
  },
  {
    oldCategorySlug: "fullstack-development",
    oldCourseSlugs: ["mean-stack"],
    seoSlug: "mean-stack-training-in-chennai",
    displayName: "MEAN Stack Development",
    trainingSlug: "mean-stack",
  },
  {
    oldCategorySlug: "fullstack-development",
    oldCourseSlugs: ["mern-stack"],
    seoSlug: "mern-stack-training-in-chennai",
    displayName: "MERN Stack Development",
    trainingSlug: "mern-stack",
  },
  {
    oldCategorySlug: "fullstack-development",
    oldCourseSlugs: ["microsoft-sharepoint"],
    seoSlug: "microsoft-sharepoint-training-in-chennai",
    displayName: "Microsoft SharePoint",
  },
  {
    oldCategorySlug: "fullstack-development",
    oldCourseSlugs: ["react-native"],
    seoSlug: "react-native-training-in-chennai",
    displayName: "React Native",
  },
  {
    oldCategorySlug: "fullstack-development",
    oldCourseSlugs: [".net-angular", "dotnet-angular"],
    seoSlug: "dotnet-angular-training-in-chennai",
    displayName: ".NET Full Stack with Angular",
    trainingSlug: "dotnet-angular",
  },
  {
    oldCategorySlug: "fullstack-development",
    oldCourseSlugs: ["react.js", "reactjs"],
    seoSlug: "reactjs-training-in-chennai",
    displayName: "React.js Development",
  },
  {
    oldCategorySlug: "fullstack-development",
    oldCourseSlugs: ["python-full-stack"],
    seoSlug: "python-full-stack-training-in-chennai",
    displayName: "Python Full Stack Development",
  },
  {
    oldCategorySlug: "fullstack-development",
    oldCourseSlugs: ["next.js-development", "nextjs-development"],
    seoSlug: "nextjs-development-training-in-chennai",
    displayName: "Next.js Development",
  },

  // UI UX Designing
  {
    oldCategorySlug: "ui-ux-designing",
    oldCourseSlugs: ["figma"],
    seoSlug: "figma-training-in-chennai",
    displayName: "Figma UI/UX Design",
  },
  {
    oldCategorySlug: "ui-ux-designing",
    oldCourseSlugs: ["photoshop"],
    seoSlug: "photoshop-training-in-chennai",
    displayName: "Adobe Photoshop",
  },
  {
    oldCategorySlug: "ui-ux-designing",
    oldCourseSlugs: ["graphic-design"],
    seoSlug: "graphic-design-training-in-chennai",
    displayName: "Graphic Design",
  },
  {
    oldCategorySlug: "ui-ux-designing",
    oldCourseSlugs: ["canva"],
    seoSlug: "canva-training-in-chennai",
    displayName: "Canva Visual Design",
  },

  // Cloud and DevOps
  {
    oldCategorySlug: "cloud-and-devops",
    oldCourseSlugs: ["mulesoft"],
    seoSlug: "mulesoft-training-in-chennai",
    displayName: "MuleSoft Anypoint Platform",
  },
  {
    oldCategorySlug: "cloud-and-devops",
    oldCourseSlugs: ["software-ag-webmethods"],
    seoSlug: "software-ag-webmethods-training-in-chennai",
    displayName: "Software AG webMethods",
  },
  {
    oldCategorySlug: "cloud-and-devops",
    oldCourseSlugs: ["aws"],
    seoSlug: "aws-training-in-chennai",
    displayName: "Amazon Web Services (AWS)",
  },
  {
    oldCategorySlug: "cloud-and-devops",
    oldCourseSlugs: ["google-cloud"],
    seoSlug: "google-cloud-training-in-chennai",
    displayName: "Google Cloud Platform (GCP)",
  },
  {
    oldCategorySlug: "cloud-and-devops",
    oldCourseSlugs: ["microsoft-azure"],
    seoSlug: "microsoft-azure-training-in-chennai",
    displayName: "Microsoft Azure",
  },
  {
    oldCategorySlug: "cloud-and-devops",
    oldCourseSlugs: ["devops"],
    seoSlug: "devops-training-in-chennai",
    displayName: "DevOps Engineering",
  },
  {
    oldCategorySlug: "cloud-and-devops",
    oldCourseSlugs: ["kubernetes"],
    seoSlug: "kubernetes-training-in-chennai",
    displayName: "Kubernetes Administration",
  },
  {
    oldCategorySlug: "cloud-and-devops",
    oldCourseSlugs: ["jenkins"],
    seoSlug: "jenkins-training-in-chennai",
    displayName: "Jenkins CI/CD Automation",
  },
  {
    oldCategorySlug: "cloud-and-devops",
    oldCourseSlugs: ["terraform"],
    seoSlug: "terraform-training-in-chennai",
    displayName: "Terraform Infrastructure as Code",
  },

  // AI and Data Science
  {
    oldCategorySlug: "ai-and-data-science",
    oldCourseSlugs: ["data-analytics"],
    seoSlug: "data-analytics-training-in-chennai",
    displayName: "Data Analytics",
    trainingSlug: "data-analytics",
  },
  {
    oldCategorySlug: "ai-and-data-science",
    oldCourseSlugs: ["ai-and-ml"],
    seoSlug: "ai-and-machine-learning-training-in-chennai",
    displayName: "AI & Machine Learning",
    trainingSlug: "ai-ml",
  },
  {
    oldCategorySlug: "ai-and-data-science",
    oldCourseSlugs: ["gen-ai", "generative-ai"],
    seoSlug: "generative-ai-training-in-chennai",
    displayName: "Generative AI",
  },
  {
    oldCategorySlug: "ai-and-data-science",
    oldCourseSlugs: ["python-for-data-analyst", "python-for-data-analytics"],
    seoSlug: "python-for-data-analytics-training-in-chennai",
    displayName: "Python for Data Analytics",
  },
  {
    oldCategorySlug: "ai-and-data-science",
    oldCourseSlugs: ["power-bi"],
    seoSlug: "power-bi-training-in-chennai",
    displayName: "Microsoft Power BI",
  },
  {
    oldCategorySlug: "ai-and-data-science",
    oldCourseSlugs: ["tableau"],
    seoSlug: "tableau-training-in-chennai",
    displayName: "Tableau Data Visualization",
  },
  {
    oldCategorySlug: "ai-and-data-science",
    oldCourseSlugs: ["sas"],
    seoSlug: "sas-training-in-chennai",
    displayName: "SAS Programming & Analytics",
  },
  {
    oldCategorySlug: "ai-and-data-science",
    oldCourseSlugs: ["r-programming"],
    seoSlug: "r-programming-training-in-chennai",
    displayName: "R Programming for Data Science",
  },
  {
    oldCategorySlug: "ai-and-data-science",
    oldCourseSlugs: ["data-analyst-with-microsoft-azure", "data-analytics-with-microsoft-azure"],
    seoSlug: "data-analyst-with-microsoft-azure-training-in-chennai",
    displayName: "Data Analytics with Microsoft Azure",
  },

  // Data Engineering
  {
    oldCategorySlug: "data-engineering",
    oldCourseSlugs: ["snowflake"],
    seoSlug: "snowflake-training-in-chennai",
    displayName: "Snowflake",
  },
  {
    oldCategorySlug: "data-engineering",
    oldCourseSlugs: ["data-engineering-with-microsoft-azure"],
    seoSlug: "data-engineering-with-microsoft-azure-training-in-chennai",
    displayName: "Data Engineering with Microsoft Azure",
  },
  {
    oldCategorySlug: "data-engineering",
    oldCourseSlugs: ["data-engineering-with-gcp", "data-engineering-with-google-cloud-(gcp)"],
    seoSlug: "data-engineering-with-gcp-training-in-chennai",
    displayName: "Data Engineering with Google Cloud (GCP)",
  },

  // Database
  {
    oldCategorySlug: "database",
    oldCourseSlugs: ["mongodb-database", "mongodb-nosql-database"],
    seoSlug: "mongodb-database-training-in-chennai",
    displayName: "MongoDB NoSQL Database",
  },
  {
    oldCategorySlug: "database",
    oldCourseSlugs: ["mssql-database", "microsoft-sql-server-(mssql)"],
    seoSlug: "mssql-database-training-in-chennai",
    displayName: "Microsoft SQL Server (MSSQL)",
  },
  {
    oldCategorySlug: "database",
    oldCourseSlugs: ["mysql-database", "mysql-database-administration"],
    seoSlug: "mysql-database-training-in-chennai",
    displayName: "MySQL Database Administration",
  },
  {
    oldCategorySlug: "database",
    oldCourseSlugs: ["postgresql-database"],
    seoSlug: "postgresql-database-training-in-chennai",
    displayName: "PostgreSQL Database",
  },

  // Software Testing
  {
    oldCategorySlug: "software-testing",
    oldCourseSlugs: ["java", "core-java-for-software-testing"],
    seoSlug: "java-for-software-testing-training-in-chennai",
    displayName: "Core Java for Software Testing",
  },
  {
    oldCategorySlug: "software-testing",
    oldCourseSlugs: ["selenium", "selenium-automation-testing"],
    seoSlug: "selenium-training-in-chennai",
    displayName: "Selenium Automation Testing",
  },
  {
    oldCategorySlug: "software-testing",
    oldCourseSlugs: ["playwright", "playwright-automation-testing"],
    seoSlug: "playwright-training-in-chennai",
    displayName: "Playwright Automation Testing",
  },
  {
    oldCategorySlug: "software-testing",
    oldCourseSlugs: ["typescript", "typescript-for-test-automation"],
    seoSlug: "typescript-training-in-chennai",
    displayName: "TypeScript for Test Automation",
  },

  // Net Working
  {
    oldCategorySlug: "net-working",
    oldCourseSlugs: ["ccna", "ccna-networking"],
    seoSlug: "ccna-training-in-chennai",
    displayName: "CCNA Networking",
  },
  {
    oldCategorySlug: "net-working",
    oldCourseSlugs: ["cybersecurity", "cybersecurity-fundamentals"],
    seoSlug: "cybersecurity-training-in-chennai",
    displayName: "Cybersecurity Fundamentals",
  },
  {
    oldCategorySlug: "net-working",
    oldCourseSlugs: ["ethical-hacking", "ethical-hacking-&-pen-testing"],
    seoSlug: "ethical-hacking-training-in-chennai",
    displayName: "Ethical Hacking & Pen Testing",
  },

  // Digital Marketing
  {
    oldCategorySlug: "digital-marketing",
    oldCourseSlugs: ["seo", "search-engine-optimization-(seo)"],
    seoSlug: "seo-training-in-chennai",
    displayName: "Search Engine Optimization (SEO)",
  },
  {
    oldCategorySlug: "digital-marketing",
    oldCourseSlugs: ["social-media-management", "social-media-marketing"],
    seoSlug: "social-media-management-training-in-chennai",
    displayName: "Social Media Marketing",
  },
  {
    oldCategorySlug: "digital-marketing",
    oldCourseSlugs: ["linkedin-marketing-and-personal-branding", "linkedin-marketing-&-branding"],
    seoSlug: "linkedin-marketing-and-personal-branding-training-in-chennai",
    displayName: "LinkedIn Marketing & Branding",
  },
  {
    oldCategorySlug: "digital-marketing",
    oldCourseSlugs: ["meta-campaigns", "meta-ads-&-performance-marketing"],
    seoSlug: "meta-campaigns-training-in-chennai",
    displayName: "Meta Ads & Performance Marketing",
  },

  // Health Care
  {
    oldCategorySlug: "health-care",
    oldCourseSlugs: ["medical-coding"],
    seoSlug: "medical-coding-training-in-chennai",
    displayName: "Medical Coding",
  },
  {
    oldCategorySlug: "health-care",
    oldCourseSlugs: ["medical-billing", "medical-billing-&-rcm"],
    seoSlug: "medical-billing-training-in-chennai",
    displayName: "Medical Billing & RCM",
  },

  // Languages
  {
    oldCategorySlug: "languages",
    oldCourseSlugs: ["ielts-general-training"],
    seoSlug: "ielts-general-training-in-chennai",
    displayName: "IELTS General Training",
  },
  {
    oldCategorySlug: "languages",
    oldCourseSlugs: ["english-language", "english-communication-skills"],
    seoSlug: "english-language-training-in-chennai",
    displayName: "English Communication Skills",
  },
  {
    oldCategorySlug: "languages",
    oldCourseSlugs: ["corporate-communication"],
    seoSlug: "corporate-communication-training-in-chennai",
    displayName: "Corporate Communication",
  },
  {
    oldCategorySlug: "languages",
    oldCourseSlugs: ["spoken-english"],
    seoSlug: "spoken-english-training-in-chennai",
    displayName: "Spoken English",
  },

  // Kidz Space
  {
    oldCategorySlug: "kidz-space",
    oldCourseSlugs: ["junior-web-development"],
    seoSlug: "junior-web-development-kids-training-in-chennai",
    displayName: "Junior Web Development",
  },
  {
    oldCategorySlug: "kidz-space",
    oldCourseSlugs: ["python-core", "python-coding-for-kids"],
    seoSlug: "python-core-kids-training-in-chennai",
    displayName: "Python Coding for Kids",
  },
  {
    oldCategorySlug: "kidz-space",
    oldCourseSlugs: ["advanced-python", "advanced-python-for-kids"],
    seoSlug: "advanced-python-kids-training-in-chennai",
    displayName: "Advanced Python for Kids",
  },
  {
    oldCategorySlug: "kidz-space",
    oldCourseSlugs: ["c-programming", "c-programming-for-kids"],
    seoSlug: "c-programming-kids-training-in-chennai",
    displayName: "C Programming for Kids",
  },
  {
    oldCategorySlug: "kidz-space",
    oldCourseSlugs: ["cpp-programming", "cpp-programming-for-kids"],
    seoSlug: "cpp-programming-kids-training-in-chennai",
    displayName: "C++ Programming for Kids",
  },
  {
    oldCategorySlug: "kidz-space",
    oldCourseSlugs: ["sql-for-kids", "sql-databases-for-kids"],
    seoSlug: "sql-for-kids-training-in-chennai",
    displayName: "SQL Databases for Kids",
  },
  {
    oldCategorySlug: "kidz-space",
    oldCourseSlugs: ["graphic-designing", "graphic-design-for-kids"],
    seoSlug: "graphic-designing-kids-training-in-chennai",
    displayName: "Graphic Design for Kids",
  },
  {
    oldCategorySlug: "kidz-space",
    oldCourseSlugs: ["ai-and-ml", "ai-&-machine-learning-for-kids"],
    seoSlug: "ai-and-ml-kids-training-in-chennai",
    displayName: "AI & Machine Learning for Kids",
  },

  // CRM
  {
    oldCategorySlug: "crm",
    oldCourseSlugs: ["salesforce-administrator"],
    seoSlug: "salesforce-administrator-training-in-chennai",
    displayName: "Salesforce Administrator",
  },
  {
    oldCategorySlug: "crm",
    oldCourseSlugs: ["salesforce-developer", "salesforce-developer-(apex-&-lwc)"],
    seoSlug: "salesforce-developer-training-in-chennai",
    displayName: "Salesforce Developer (Apex & LWC)",
  },

  // App Development
  {
    oldCategorySlug: "app-development",
    oldCourseSlugs: ["react-native", "react-native-app-development"],
    seoSlug: "react-native-app-development-training-in-chennai",
    displayName: "React Native App Development",
  },

  // Automation
  {
    oldCategorySlug: "automation",
    oldCourseSlugs: ["microsoft-power-automate"],
    seoSlug: "microsoft-power-automate-training-in-chennai",
    displayName: "Microsoft Power Automate",
  },

  // Training-only routes (newCourseData.js)
  {
    oldCategorySlug: "software-testing",
    oldCourseSlugs: [],
    seoSlug: "automation-testing-training-in-chennai",
    displayName: "Automation Testing",
    trainingSlug: "automation-testing",
    trainingOnly: true,
  },
  {
    oldCategorySlug: "cloud-and-devops",
    oldCourseSlugs: [],
    seoSlug: "aws-devops-training-in-chennai",
    displayName: "AWS & DevOps Engineering",
    trainingSlug: "aws-devops",
    trainingOnly: true,
  },
];

const categoryByKey = new Map(CATEGORY_SEO_ROUTES.map((c) => [c.key, c]));
const categoryByOldSlug = new Map(CATEGORY_SEO_ROUTES.map((c) => [c.oldSlug, c]));
const categoryBySeoSlug = new Map(CATEGORY_SEO_ROUTES.map((c) => [c.seoSlug, c]));

const courseBySeoSlug = new Map(COURSE_SEO_ROUTES.map((c) => [c.seoSlug, c]));
const courseByTrainingSlug = new Map(
  COURSE_SEO_ROUTES.filter((c) => c.trainingSlug).map((c) => [c.trainingSlug, c])
);
const courseByCatAndOldSlug = new Map();
for (const entry of COURSE_SEO_ROUTES) {
  for (const oldCourseSlug of entry.oldCourseSlugs) {
    courseByCatAndOldSlug.set(`${entry.oldCategorySlug}/${oldCourseSlug}`, entry);
  }
}

export function getCategoryRouteInfo(categoryKeyOrSlug = "") {
  const clean = String(categoryKeyOrSlug).trim();
  return (
    categoryByKey.get(clean) ||
    categoryByOldSlug.get(clean.toLowerCase()) ||
    categoryBySeoSlug.get(clean.toLowerCase()) ||
    null
  );
}

export function getCategoryDisplayName(categoryKeyOrSlug = "") {
  return getCategoryRouteInfo(categoryKeyOrSlug)?.displayName || categoryKeyOrSlug;
}

export function getCategoryPath(categoryKeyOrSlug = "") {
  const info = getCategoryRouteInfo(categoryKeyOrSlug);
  return info ? `/${info.seoSlug}` : "/courses-categories";
}

export function getCourseRouteByOldSlugs(oldCategorySlug = "", oldCourseSlug = "") {
  return (
    courseByCatAndOldSlug.get(
      `${String(oldCategorySlug).trim().toLowerCase()}/${String(oldCourseSlug).trim().toLowerCase()}`
    ) || null
  );
}

export function getCourseRouteBySeoSlug(seoSlug = "") {
  return courseBySeoSlug.get(String(seoSlug).trim().toLowerCase()) || null;
}

export function getCourseRouteByTrainingSlug(trainingSlug = "") {
  return courseByTrainingSlug.get(String(trainingSlug).trim().toLowerCase()) || null;
}

/** Slug the old FAQ link builder produced from a course display name. */
function displayNameTrainingSlug(displayName = "") {
  return `${String(displayName)
    .toLowerCase()
    .trim()
    .replace(/c\+\+/g, "cpp")
    .replace(/\+\+/g, "cpp")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .replace(/[().]/g, "")}-training-in-chennai`;
}

/** Generate clean path-to-regexp safe permanent 301 redirects for next.config.mjs */
export function getAllSeoRedirects() {
  const rules = [
    { source: "/portfolio", destination: "/software-solutions", permanent: true },
    { source: "/portfolio-v2", destination: "/software-solutions", permanent: true },
    { source: "/software", destination: "/software-solutions", permanent: true },
    { source: "/thank-you", destination: "/thankyou", permanent: true },
    { source: "/courses/data-analytics", destination: "/data-analytics-training-in-chennai", permanent: true },
    { source: "/courses/data-science", destination: "/ai-and-data-science-course-in-chennai", permanent: true },
    { source: "/courses/data-visualization/:course*", destination: "/ai-and-data-science-course-in-chennai", permanent: true },
    { source: "/study-abroad/ielts", destination: "/ielts-coaching-in-chennai", permanent: true },
    { source: "/study-abroad/pte", destination: "/pte-coaching-in-chennai", permanent: true },
    { source: "/study-abroad/duolingo", destination: "/duolingo-coaching-in-chennai", permanent: true },
    { source: "/blogs/all", destination: "/blogs", permanent: true },
    {
      source: "/curriculum/UC_Snowflake_V1.0.pdf",
      destination: "/curriculum/UC_Snowflake_Data_Engineering_V1.0.pdf",
      permanent: true,
    },
    {
      source: "/blogs/data-engineering-course-sql-python-azure-databricks",
      destination: "/blogs/data-engineering-course-microsoft-azure",
      permanent: true,
    },
  ];

  // Category old & plural -> singular SEO root
  for (const cat of CATEGORY_SEO_ROUTES) {
    rules.push({
      source: `/courses/${cat.oldSlug}`,
      destination: `/${cat.seoSlug}`,
      permanent: true,
    });
    const pluralSlug = cat.seoSlug.replace(/-course-in-chennai$/, "-courses-in-chennai");
    if (pluralSlug !== cat.seoSlug) {
      rules.push({
        source: `/${pluralSlug}`,
        destination: `/${cat.seoSlug}`,
        permanent: true,
      });
    }
  }

  // Course old -> SEO root (skip special regex chars like () + which are handled cleanly by page-level permanentRedirect)
  const safePathSegment = /^[a-z0-9.-]+$/;
  for (const course of COURSE_SEO_ROUTES) {
    for (const oldSlug of course.oldCourseSlugs) {
      if (!safePathSegment.test(oldSlug)) continue;
      // Escape dots for path-to-regexp literal match
      const escapedOldSlug = oldSlug.replace(/\./g, "\\.");
      rules.push({
        source: `/courses/${course.oldCategorySlug}/${escapedOldSlug}`,
        destination: `/${course.seoSlug}`,
        permanent: true,
      });
    }
    // Old FAQ links were built from the display name instead of the route
    // ("Angular Development" -> /angular-development-training-in-chennai).
    // Send those 404 URLs to the real course page in case they were shared or indexed.
    const displayNamePath = `/${displayNameTrainingSlug(course.displayName)}`;
    if (
      displayNamePath !== `/${course.seoSlug}` &&
      !courseBySeoSlug.has(displayNamePath.slice(1)) &&
      !rules.some((rule) => rule.source === displayNamePath)
    ) {
      rules.push({
        source: displayNamePath,
        destination: `/${course.seoSlug}`,
        permanent: true,
      });
    }
    if (course.trainingSlug) {
      rules.push({
        source: `/training/${course.trainingSlug}`,
        destination: `/${course.seoSlug}`,
        permanent: true,
      });
    }
  }

  return rules;
}
