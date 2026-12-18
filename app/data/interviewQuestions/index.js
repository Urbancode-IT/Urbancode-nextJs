import { COURSE_SEO_ROUTES } from "@/lib/seoRoutesData.mjs";
import { FULLSTACK_AND_LANGUAGES_INTERVIEW_QA } from "./fullstackAndLanguages.js";
import { AI_DATA_AND_ENG_INTERVIEW_QA } from "./aiDataAndEng.js";
import { CLOUD_TESTING_SECURITY_INTERVIEW_QA } from "./cloudTestingSecurity.js";
import { DESIGN_MARKETING_HEALTH_CRM_INTERVIEW_QA } from "./designMarketingHealthCrm.js";
import { LANGUAGES_AND_KIDS_INTERVIEW_QA } from "./languagesAndKids.js";

const RAW_QA_BY_SLUG = {
  ...FULLSTACK_AND_LANGUAGES_INTERVIEW_QA,
  ...AI_DATA_AND_ENG_INTERVIEW_QA,
  ...CLOUD_TESTING_SECURITY_INTERVIEW_QA,
  ...DESIGN_MARKETING_HEALTH_CRM_INTERVIEW_QA,
  ...LANGUAGES_AND_KIDS_INTERVIEW_QA,
};

// Alias normalization helpers if needed

const TOP_INTERVIEW_ORDER = [
  "generative-ai",
  "ai-software-engineering",
  "ai-powered-fullstack",
  "ai-and-machine-learning",
  "data-engineering-with-microsoft-azure",
  "data-analytics",
  "mern-stack",
  "mean-stack",
  "python-full-stack",
  "java-full-stack-development",
  "dotnet-angular",
  "aws-devops",
  "aws",
  "devops",
  "ielts",
  "pte",
  "duolingo",
  "automation-testing",
  "playwright",
  "selenium",
  "power-bi",
  "sap-abap",
  "microsoft-azure",
  "data-engineering-with-gcp",
  "core-python",
  "core-java",
  "cybersecurity",
  "figma",
];

const LABEL_MAP = {
  "generative-ai": "Generative AI",
  "ai-software-engineering": "AI Software Engineering",
  "ai-powered-fullstack": "AI-Powered Full Stack",
  "ai-and-machine-learning": "AI & Machine Learning",
  "data-engineering-with-microsoft-azure": "Data Engineering (Azure)",
  "data-analytics": "Data Analytics",
  "mern-stack": "MERN Stack",
  "mean-stack": "MEAN Stack",
  "python-full-stack": "Python Full Stack",
  "java-full-stack-development": "Java Full Stack",
  "dotnet-angular": ".NET Angular",
  "aws-devops": "AWS & DevOps",
  aws: "AWS Cloud",
  devops: "DevOps Engineering",
  ielts: "IELTS Speaking & Writing",
  pte: "PTE Academic",
  duolingo: "Duolingo English Test",
  "automation-testing": "Automation Testing",
  playwright: "Playwright",
  selenium: "Selenium",
  "power-bi": "Power BI",
  "sap-abap": "SAP ABAP",
  "microsoft-azure": "Microsoft Azure",
  "data-engineering-with-gcp": "GCP Data Engineering",
  snowflake: "Snowflake",
  "core-python": "Python",
  "core-java": "Java",
  cybersecurity: "Cybersecurity",
  figma: "UI/UX Design (Figma)",
};

const ENGLISH_PROFICIENCY_INTERVIEW_ROUTES = [
  {
    slug: "ielts",
    title: "IELTS",
    coursePath: "/ielts-coaching-in-chennai",
    categoryPath: "/english-and-foreign-languages-course-in-chennai",
    categoryName: "English Proficiency",
  },
  {
    slug: "pte",
    title: "PTE Academic",
    coursePath: "/pte-coaching-in-chennai",
    categoryPath: "/english-and-foreign-languages-course-in-chennai",
    categoryName: "English Proficiency",
  },
  {
    slug: "duolingo",
    title: "Duolingo English Test",
    coursePath: "/duolingo-coaching-in-chennai",
    categoryPath: "/english-and-foreign-languages-course-in-chennai",
    categoryName: "English Proficiency",
  },
];

function buildAllEntries() {
  const bySlug = new Map();

  for (const ep of ENGLISH_PROFICIENCY_INTERVIEW_ROUTES) {
    const questions = RAW_QA_BY_SLUG[ep.slug] || [];
    bySlug.set(ep.slug, {
      slug: ep.slug,
      href: `/interview-questions/${ep.slug}`,
      title: ep.title,
      shortLabel: LABEL_MAP[ep.slug] || ep.title,
      linkText: `${LABEL_MAP[ep.slug] || ep.title} Interview Questions`,
      coursePath: ep.coursePath,
      categoryPath: ep.categoryPath,
      categoryName: ep.categoryName,
      questions,
    });
  }

  for (const course of COURSE_SEO_ROUTES) {
    const slug = course.seoSlug.replace(/-training-in-chennai$/, "");
    if (bySlug.has(slug)) continue;
    const questions = RAW_QA_BY_SLUG[slug] || [];
    const shortLabel = LABEL_MAP[slug] || course.displayName;
    bySlug.set(slug, {
      slug,
      href: `/interview-questions/${slug}`,
      title: course.displayName,
      shortLabel,
      linkText: `${shortLabel} Interview Questions`,
      coursePath: `/${course.seoSlug}`,
      categoryPath: `/${course.oldCategorySlug === "fullstack-development"
        ? "full-stack-development"
        : course.oldCategorySlug === "cloud-and-devops"
          ? "cloud-computing-and-devops"
          : course.oldCategorySlug === "net-working"
            ? "networking-and-cybersecurity"
            : course.oldCategorySlug === "health-care"
              ? "healthcare-and-medical-coding"
              : course.oldCategorySlug === "crm"
                ? "salesforce-and-crm"
                : course.oldCategorySlug === "app-development"
                  ? "mobile-app-development"
                  : course.oldCategorySlug === "automation"
                    ? "microsoft-power-platform-automation"
                    : course.oldCategorySlug === "languages"
                      ? "english-and-foreign-languages"
                      : course.oldCategorySlug === "kidz-space"
                        ? "kids-coding"
                        : course.oldCategorySlug === "database"
                          ? "database-management"
                          : course.oldCategorySlug}-course-in-chennai`,
      categoryName: course.oldCategorySlug.replace(/-/g, " "),
      questions,
    });
  }

  const ordered = [];
  const used = new Set();

  for (const slug of TOP_INTERVIEW_ORDER) {
    const item = bySlug.get(slug);
    if (item && !used.has(slug)) {
      ordered.push(item);
      used.add(slug);
    }
  }

  for (const [slug, item] of bySlug.entries()) {
    if (!used.has(slug)) {
      ordered.push(item);
      used.add(slug);
    }
  }

  return ordered;
}

export const ALL_INTERVIEW_ENTRIES = buildAllEntries();

const entryBySlug = new Map(ALL_INTERVIEW_ENTRIES.map((e) => [e.slug, e]));

export function getInterviewEntryBySlug(slug = "") {
  return entryBySlug.get(String(slug).trim().toLowerCase()) || null;
}
