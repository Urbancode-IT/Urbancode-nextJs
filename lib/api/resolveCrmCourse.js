import { normalizeCourses } from "./externalCourses";

const CRM_COURSES_CACHE = { list: null, records: null, fetchedAt: 0 };
const CACHE_TTL_MS = 60 * 60 * 1000;

/** Website / marketing titles mapped to exact Zen CRM course_name values. */
const COURSE_ALIASES = {
  "mern stack": "MERN",
  "mern stack development": "MERN",
  "mean stack": "MEAN",
  "mean stack development": "MEAN",
  "dotnet angular": ".NET Angular",
  "net full stack with angular": ".NET Angular",
  "java full stack development": "Java Fullstack",
  "java fullstack development": "Java Fullstack",
  "java full stack": "Java Fullstack",
  "python full stack": "Python stack",
  "python full stack development": "Python stack",
  "python fullstack": "Python stack",
  "ai powered fullstack": "MERN",
  "ai powered full stack": "MERN",
  "ai software engineering": "MERN",
  "ai software engineer": "MERN",
  "next js development": "NextJS",
  "next.js development": "NextJS",
  "react js": "ReactJS",
  "react.js": "ReactJS",
  "react js development": "ReactJS",
  "angular development": "Angular",
  "generative ai": "GEN AI",
  "gen ai": "GEN AI",
  "ai and machine learning": "AIML",
  "python for data analytics": "Python for Data Analyst",
  "data analytics with microsoft azure": "Data Analytics",
  "microsoft sharepoint": "SharePoint",
  "c and c++ programming": "C++",
  "c and c programming": "C++",
  "data structures and algorithms dsa": "DSA",
  "data structures and algorithms": "DSA",
  "html and css": "HTML,CSS,JS",
  "ui ux designing": "UI/UX",
  "ui ux design": "UI/UX",
  "software testing": "Java Selenium",
  "automation testing": "Playwright",
  "power automate": "power Automation",
  "microsoft power automate": "power Automation",
  "digital marketing": "Digital marketing",
  "cloud and devops": "Devops",
  "aws cloud computing": "AWS",
  "aws cloud": "AWS",
  "data science": "AIML",
  "python with ai": "GEN AI",
  "full stack development": "Web development",
  "fullstack development": "Web development",
  "cyber security": "Cyber Security",
  "cybersecurity": "Cyber Security",
  "data analytics": "Data Analytics",
  "data engineering": "Data Engineering",
  snowflake: "Data Engineering",
  "data visualization": "Power BI",
  "salesforce crm": "Salesforce",
  "kids courses free demo class": "Core Python for Kids",
  "kids course enrollment": "Core Python for Kids",
  "kids play zone free demo": "Scratch",
  "junior web developer": "Web development",
  "core python for kids": "Core Python for Kids",
  "kids core python": "Core Python for Kids",
  "advanced python": "Advanced Python",
  c: "C",
  "c programming": "C",
  cpp: "C++",
  "c plus plus": "C++",
  "sql": "MySQL",
  "graphic designing": "Graphic Designing",
  "ai ml": "AIML",
  "freedom sale course": "other",
  "anniversary flash sale": "other",
  "help me choose my course": "other",
  "help me choose": "other",
};

function normalizeKey(value = "") {
  return String(value)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/\b(courses?|training)\s+in\s+chennai\b/g, " ")
    .replace(/\bin\s+chennai\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripNoise(key) {
  return key
    .replace(/\b(stack|development|course|courses|training|program|certification|mastery|bootcamp|chennai|in|full|kids)\b/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function extractCourseNames(crmCourses = []) {
  return crmCourses
    .map((course) => (typeof course === "string" ? course : course?.course_name))
    .filter(Boolean);
}

function findExactName(raw, names) {
  return names.find((name) => name.toLowerCase() === raw.toLowerCase()) || null;
}

export function findCrmCourseById(courseId, crmCourses = []) {
  const id = String(courseId || "").trim();
  if (!id) return null;
  return crmCourses.find(
    (course) => typeof course === "object" && String(course.course_id) === id
  ) || null;
}

/** Use Zen dropdown selection as-is — no alias/fuzzy remapping. */
export function resolveEnrollmentCourse(input, crmCourses = []) {
  const courseId = typeof input === "object" ? input?.course_id : "";
  const rawCourse = String(
    typeof input === "object" ? input?.course || input?.course_name : input || ""
  ).trim();

  if (courseId) {
    const byId = findCrmCourseById(courseId, crmCourses);
    if (byId?.course_name) return byId.course_name;
  }

  const names = extractCourseNames(crmCourses);
  const exact = findExactName(rawCourse, names);
  if (exact) return exact;

  return resolveCrmCourseName(rawCourse, crmCourses);
}

function findAliasName(raw, names) {
  const alias = COURSE_ALIASES[normalizeKey(raw)];
  if (!alias) return null;
  return findExactName(alias, names) || alias;
}

function findFullstackMatch(raw, names) {
  const key = normalizeKey(raw);
  const isFullstackish =
    key.includes("fullstack") ||
    key.includes("full stack") ||
    key.includes("software engineering");

  if (!isFullstackish) return null;

  // Website AI/modern fullstack titles map to MERN in Zen (exact CRM course required).
  if (
    key.includes("ai powered") ||
    key.includes("ai software") ||
    key.includes("software engineering")
  ) {
    return findExactName("MERN", names) || findExactName("Web development", names);
  }

  const priorities = ["Java Fullstack", "Python stack", "MERN", "MEAN", "Web development"];
  for (const preferred of priorities) {
    const match = findExactName(preferred, names);
    if (match) return match;
  }

  return null;
}

function findFuzzyName(raw, names) {
  const inputKey = stripNoise(normalizeKey(raw));
  // Short labels (e.g. "C", "R") must match via exact name or alias — not substring fuzzy.
  if (!inputKey || inputKey.length < 3) return null;

  let best = null;
  let bestScore = 0;

  for (const name of names) {
    const nameKey = stripNoise(normalizeKey(name));
    if (!nameKey || nameKey.length < 3) continue;

    if (inputKey === nameKey) return name;

    // Avoid matching short AI tokens (e.g. "gen ai") for fullstack course titles.
    if (inputKey.includes("fullstack") || inputKey.includes("full stack")) {
      if (nameKey === "gen ai" || nameKey === "aiml") continue;
    }

    if (inputKey.includes(nameKey) || nameKey.includes(inputKey)) {
      const score = Math.min(inputKey.length, nameKey.length);
      if (score < 3) continue;
      if (score > bestScore) {
        bestScore = score;
        best = name;
      }
    }
  }

  return best;
}

/**
 * Maps a website course label to an exact Zen CRM course_name.
 * Always returns a name that exists in Zen when the CRM list is available —
 * Zen rejects unknown course titles with HTTP 400.
 */
export function resolveCrmCourseName(input, crmCourses = []) {
  const raw = String(input || "").trim();
  if (!raw) return "other";

  const names = extractCourseNames(crmCourses);

  const exact = findExactName(raw, names);
  if (exact) return exact;

  const aliasEarly = findAliasName(raw, names);
  if (aliasEarly) return aliasEarly;

  const fullstack = findFullstackMatch(raw, names);
  if (fullstack) return fullstack;

  const fuzzy = findFuzzyName(raw, names);
  if (fuzzy) return fuzzy;

  // Only fall back to "other" / raw when we have no safer known match.
  if (names.includes("other")) return "other";
  if (names.includes("MERN")) return "MERN";
  return names[0] || raw;
}

export async function fetchCrmCourses() {
  const now = Date.now();
  if (CRM_COURSES_CACHE.records && now - CRM_COURSES_CACHE.fetchedAt < CACHE_TTL_MS) {
    return CRM_COURSES_CACHE.records;
  }

  if (!process.env.CRM_API_KEY) {
    return CRM_COURSES_CACHE.records || [];
  }

  try {
    const response = await fetch("https://api.zen-urbancode.in/leads/external-courses", {
      method: "GET",
      headers: {
        "x-api-key": process.env.CRM_API_KEY,
        "Content-Type": "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return CRM_COURSES_CACHE.records || [];
    }

    const data = await response.json();
    const courses = normalizeCourses(data);
    CRM_COURSES_CACHE.records = courses;
    CRM_COURSES_CACHE.list = courses.map((course) => course.course_name);
    CRM_COURSES_CACHE.fetchedAt = now;
    return courses;
  } catch (error) {
    console.error("[resolveCrmCourse] Failed to fetch CRM courses:", error);
    return CRM_COURSES_CACHE.records || [];
  }
}

export async function fetchCrmCourseNames() {
  const courses = await fetchCrmCourses();
  return extractCourseNames(courses);
}

export async function resolveCrmCourseNameAsync(input, courseId = "") {
  const courses = await fetchCrmCourses();
  return resolveEnrollmentCourse({ course: input, course_id: courseId }, courses);
}
