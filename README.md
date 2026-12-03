# Urbancode Next.js Website — SEO, Content & URL Architecture Guide

Website: https://www.urbancode.in/  
Branch: `seo/stage1-content-audit-2026-12`

This README documents all SEO, GEO/AEO, routing, content, and lead-generation updates implemented across the Urbancode Next.js web application.

---

## 1. Key SEO & Content Updates Implemented

### Homepage (`/`)
- **Title & Hero `<h1>`**: Updated `app/page.js` metadata and `app/components/Home/v2/HomeV2Hero.jsx` hero heading to **`IT Training Institute & Study Abroad Consultancy in Chennai`**, accurately distinguishing IT training (institute) and overseas education (consultancy) across Chennai/Tirunelveli/online and Velachery.
- **AI-Powered Courses Section (`HomeV2AiCourses.jsx`)**: Updated eyebrow (`AI-powered courses in Chennai`), heading (`Job-ready AI & software training for modern tech careers`), durations aligned with `coursesData.js`, syllabus-accurate descriptions, and links to `/...-training-in-chennai` endpoints.
- **100% Job Guaranteed Courses Section (`HomeV2GuaranteeSection.jsx`)**: Updated to **`100% Job Guaranteed Courses in Chennai`** with milestone eligibility terms (`*100% job guarantee applies to eligible learners completing attendance, project reviews and assessment criteria.`), clean titles (`MERN Stack Development`, `MEAN Stack Development`, `.NET Full Stack with Angular`, `Data Analytics`, `AI & Machine Learning`, `Automation Testing`, `AWS & DevOps Engineering`), and root SEO URLs.
- **Other Homepage Sections & Footer**: Updated `HomeV2InDemandTools.jsx`, `HomeV2StudyAbroad.jsx`, `HomeV2GetCertified.jsx`, `HomeV2GoogleReviews.jsx`, `HomeV2TrendingCourses.jsx` (`Popular Courses in Chennai`), `HomeV2InterviewPrep.jsx` (`Interview Questions & Practical Prep` expandable directory linking all 82 courses), `app/data/homeFaqs.js`, `app/data/institutionVideosData.js`, and `app/components/footer/Footer.jsx` to point directly to canonical root URLs. (`HomeV2Alumni` remains intentionally hidden per prior instruction.)
- **Practical Interview Questions Hub (`/interview-questions` & `/interview-questions/{slug}`)**: Added 82 dedicated course interview preparation guides (`820` unique scenario-based questions & practical answers across `app/data/interviewQuestions/`), highlighting Urbancode's practical mock interview and live debugging training methodology, cross-linked from the Homepage, individual course pages, and `app/sitemap.js`.

---

## 2. Root-Level SEO Course, Category & English Proficiency Endpoints (`/{slug}`)

Course, category, and English proficiency URLs have been moved from nested `/courses/...`, `/training/...`, and `/study-abroad/{ielts,pte,duolingo}` endpoints to flat, high-intent root URLs tailored for Chennai organic reach:

- **Course URL Pattern**: `/{course}-training-in-chennai` (79 total: 77 courses from `coursesData.js` + `automation-testing` and `aws-devops` from `newCourseData.js`)
  - Examples: `/generative-ai-training-in-chennai`, `/mern-stack-training-in-chennai`, `/data-analytics-training-in-chennai`, `/aws-training-in-chennai`, `/python-core-kids-training-in-chennai`
- **Category URL Pattern**: `/{category}-course-in-chennai` (16 total categories — singular `course` slug with 301 redirects from `-courses-in-chennai` and `/courses/{category}`)
  - Examples: `/full-stack-development-course-in-chennai`, `/ai-and-data-science-course-in-chennai`, `/cloud-computing-and-devops-course-in-chennai`, `/networking-and-cybersecurity-course-in-chennai`, `/healthcare-and-medical-coding-course-in-chennai`
- **English Proficiency URL Pattern**: `/ielts-coaching-in-chennai`, `/pte-coaching-in-chennai`, `/duolingo-coaching-in-chennai` (with 301 permanent redirects from `/study-abroad/ielts`, `/study-abroad/pte`, and `/study-abroad/duolingo`)

### Architecture Files
- `lib/seoRoutesData.mjs` — Single source of truth for all 16 category routes, 79 course routes, clean display names, and legacy 301 redirect rules (149 total rules).
- `lib/courseSlugs.js` — Helper functions (`getCategoryPath`, `getCoursePath`, `getTrainingPath`, `getCategoryDisplayName`, `getCourseDisplayName`, legacy lookup helpers).
- `app/[slug]/page.jsx` — Static root router (`dynamicParams = false`) pre-rendering all 95 course/category URLs with Chennai-targeted `<title>`, canonical URLs, and `Course` JSON-LD schema.
- `next.config.mjs` & Legacy Route Fallbacks (`app/courses/[categorySlug]/page.jsx`, `app/courses/[categorySlug]/[courseSlug]/page.jsx`, `app/training/[slug]/page.jsx`) — Permanent **301 redirects** from all legacy `/courses/...` and `/training/...` URLs to prevent broken links or lost search equity.

### Course & Category Name Updates Inside Course Views
- Updated category labels and course titles in `Courses.jsx`, `CourseCategoryPage.jsx`, `SingleCoursepage.jsx`, `app/data/newCourseData.js`, and `coursesData.js` so inside headings, cards, and hero `<h1>` elements naturally include **`in Chennai`** / clean domain names (e.g., `Full Stack Development Courses in Chennai`, `Generative AI Course in Chennai`, `Networking & Cybersecurity Courses in Chennai`, `Healthcare & Medical Coding Courses in Chennai`), while preserving CRM lead resolution via `lib/api/resolveCrmCourse.js`.

---

## 3. Study Abroad & English Proficiency Pages
- **Hub (`/study-abroad`)**: Clarified Velachery-only Study Abroad counselling, updated IELTS/PTE/Duolingo score scales, replaced unverified guarantee/loan/partner stats, and added official NMC/FMGL verification guidance across MBBS sections.
- **8 Destination Pages** (`/study-abroad/{usa,uk,canada,australia,germany,ireland,new-zealand,singapore}`): Rewrote all banner descriptions, intro paragraphs, and FAQs (updated Canada SDS Nov 2024 discontinuation & SOWP rules, Australia AUD 29,710 & Subclass 485 durations, UK Graduate Route & dependant restrictions, Germany APS/Blocked Account & public tuition caveats, New Zealand NZQA/Green List rules, Singapore MOM part-time rules; replaced `"Visa Assurance"` with `"Visa Documentation Guidance"`).
- **3 English Proficiency Pages** (`/ielts-coaching-in-chennai`, `/pte-coaching-in-chennai`, `/duolingo-coaching-in-chennai`): Moved from `/study-abroad/{ielts,pte,duolingo}` (now 301-redirected) to root Chennai-targeted coaching endpoints; corrected copied IELTS copy on PTE (`10–90`, 3 sections) and Duolingo (`10–160` adaptive subscores + video/writing sample), linked from Study Abroad and Homepage Trending Courses, and added to `app/sitemap.js`.

---

## 4. Hidden High-Intent SEO Lead-Generation Pages

These 6 dedicated landing pages are **not linked in the main Navbar/Header/Footer UI** (invisible in site navigation) while indexed via **`/sitemap.xml`** (`app/sitemap.js`) with local schema and direct lead-capture forms (`app/components/common/SeoLandingPage.jsx` + `EnquiryFormModal`):

1. `/it-training-institute-in-velachery` — Velachery main branch IT + Study Abroad landing page
2. `/it-training-institute-in-pallikaranai` — Pallikaranai / South Chennai & OMR branch landing page
3. `/it-training-institute-in-tirunelveli` — Tirunelveli / South Tamil Nadu branch landing page
4. `/study-abroad-consultants-in-chennai` — Velachery Study Abroad consultancy landing page
5. `/100-percent-job-guaranteed-courses-in-chennai` — 7 Career-Guarantee IT tracks overview
6. `/software-training-institute-in-chennai` — High-intent Chennai software coaching landing page

---

## 5. Business & Post-Deploy Checklist

- **Sitemap**: Once deployed, submit `https://www.urbancode.in/sitemap.xml` in Google Search Console so Google indexes the new `/{slug}` endpoints, invisible local landing pages, and processes the 301 redirects from legacy `/courses/...` and `/training/...` URLs.
- **Legal Policy Text**: Review `app/policies/page.jsx` (line 90 contains pre-existing `"Placement assistance is provided with 100% guarantee."`) with business/legal owners if policy wording needs alignment.
- **Local Verification**: Confirm live Google Business Profile ratings/review counts and periodic immigration/tuition updates on Study Abroad pages.

---

### Previous Repo Notes
Urbancode Next.js migration (compiler backend, CORS fix, AWS tools integration, Study Abroad section, SEO audit & optimization).
