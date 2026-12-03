import SeoLandingPage from "@/app/components/common/SeoLandingPage";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";

const URL = `${SITE_URL}/software-training-institute-in-chennai`;

export const metadata = {
  title: "Software Training Institute in Chennai | 75+ IT Courses | Urbancode",
  description:
    "Explore practical software training courses in Chennai at Urbancode Edutech. Generative AI, Full Stack Development, Data Engineering, Cloud DevOps, Software Testing & Medical Coding in Velachery, Pallikaranai, Tirunelveli and live online.",
  keywords: [
    "Software training institute in Chennai",
    "IT coaching centre in Chennai",
    "Coding institute in Chennai with placement",
    "Generative AI training in Chennai",
    "Full stack developer institute Chennai",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "Software Training Institute in Chennai | Urbancode Edutech",
    description:
      "Industry-aligned IT & coding courses across Chennai (Velachery & Pallikaranai), Tirunelveli and live online with Tamil & English mentors.",
    url: URL,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
};

export default function SoftwareTrainingInstituteChennaiPage() {
  return (
    <SeoLandingPage
      eyebrow="IT & Non-IT Career Training · Chennai & Online"
      h1="Software Training Institute in Chennai — Classroom & Live Online"
      subtitle="Master 75+ practical courses across Generative AI, Full Stack Development, Data Engineering, Cloud Computing, Software Testing, Digital Marketing and Medical Coding. Learn from working IT professionals in Velachery, Pallikaranai, Tirunelveli or live online across Tamil Nadu."
      primaryCtaLabel="Book Free Demo Class"
      leadPlace="SEO Landing — Software Training Institute Chennai"
      highlights={[
        { title: "75+ Job-Ready Programs", desc: "Covering modern AI engineering, Azure Data Engineering, Full Stack, Testing, SAP ABAP, MuleSoft and Non-IT domains." },
        { title: "Working IT Trainers", desc: "Learn practical architecture, debugging and deployment workflows used in Chennai software teams today." },
        { title: "2 Chennai Campuses + Tirunelveli", desc: "Attend offline classes in Velachery, Pallikaranai or Tirunelveli—or join live interactive online classes." },
        { title: "Tamil & English Support", desc: "Bilingual classroom explanations ensure every concept clicks before hands-on lab coding." },
        { title: "Internship & Live Projects", desc: "Work on realistic projects and apply for 1–3 month performance-based internship opportunities." },
        { title: "Career Support & Job Guarantee Tracks", desc: "Structured placement drives, resume building and mock technical/HR interviews for eligible graduates." },
      ]}
      featuredCourses={[
        { title: "Generative AI Training in Chennai", tag: "AI Flagship", desc: "Prompt engineering, OpenAI/Gemini APIs, LangChain and production RAG apps.", href: "/generative-ai-training-in-chennai", crmName: "GEN AI" },
        { title: "AI-Powered Full Stack Training in Chennai", tag: "Full Stack + AI", desc: "MERN stack paired with Cursor, GitHub Copilot and modern AI dev tooling.", href: "/ai-powered-fullstack-training-in-chennai", crmName: "MERN" },
        { title: "Data Engineering with Microsoft Azure", tag: "Cloud Data", desc: "SQL, Python, Azure Data Factory, Synapse Analytics, Spark & Databricks.", href: "/data-engineering-with-microsoft-azure-training-in-chennai", crmName: "Data Engineering" },
        { title: "Automation Testing Training in Chennai", tag: "QA Track", desc: "Selenium, Playwright TypeScript, API testing & CI/CD automation frameworks.", href: "/automation-testing-training-in-chennai", crmName: "Playwright" },
        { title: "AWS & DevOps Training in Chennai", tag: "Cloud DevOps", desc: "AWS services, Docker containers, Kubernetes orchestration, Terraform & Jenkins.", href: "/aws-devops-training-in-chennai", crmName: "AWS" },
        { title: "SAP ABAP Training in Chennai", tag: "Enterprise ERP", desc: "ABAP Workbench, Data Dictionary, ALV Reports, BAPI/BAdI & OData services.", href: "/sap-abap-training-in-chennai", crmName: "SAP ABAP" },
      ]}
      faqs={[
        { q: "What makes Urbancode different from other software training institutes in Chennai?", a: "Every course combines bilingual Tamil & English mentor instruction, practical coding labs in small batches, real GitHub project portfolios, and structured interview preparation rather than recorded theory lectures." },
        { q: "Which branches can I visit for offline classes?", a: "We operate offline classrooms at Velachery and Pallikaranai in Chennai, as well as our Tirunelveli campus, alongside live online classes for learners anywhere." },
        { q: "Can I attend a free demo session before joining?", a: "Yes. Submit the enquiry form on this page to schedule a free counselling call and live demo session for your preferred course." },
      ]}
    />
  );
}
