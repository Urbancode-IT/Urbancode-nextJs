import SeoLandingPage from "@/app/components/common/SeoLandingPage";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";
import { getCourseBranchPath } from "@/lib/branchSeo.mjs";

const URL = `${SITE_URL}/it-training-institute-in-velachery`;

export const metadata = {
  title: "IT Training Institute in Velachery | Urbancode Edutech",
  description:
    "Looking for a practical IT training institute in Velachery, Chennai? Join Urbancode near Phoenix Marketcity & Guru Nanak College for Full Stack, Generative AI, Data Analytics, AWS DevOps & Study Abroad counselling.",
  keywords: [
    "IT training institute in Velachery",
    "Software training institute in Velachery",
    "Full stack course in Velachery",
    "Data analytics course Velachery",
    "Study abroad consultants in Velachery",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "IT Training Institute in Velachery | Urbancode",
    description:
      "Classroom IT & AI training + Study Abroad counselling at our Velachery, Chennai campus near Phoenix Marketcity.",
    url: URL,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
};

export default function VelacheryTrainingPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Urbancode Edutech — Velachery Campus",
    url: URL,
    telephone: "+91 9878798797",
    address: {
      "@type": "PostalAddress",
      streetAddress: "52/159, Velachery Rd, next to Guru Nanak College, near Phoenix Marketcity, Anna Garden, Velachery",
      addressLocality: "Chennai",
      addressRegion: "TN",
      postalCode: "600042",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SeoLandingPage
        branchSlug="velachery"
        eyebrow="Velachery Main Campus"
        h1="IT & Software Training Institute in Velachery"
        subtitle="Master job-ready Full Stack Development, Generative AI, Data Analytics, Software Testing and Cloud DevOps with bilingual Tamil & English mentorship at our Velachery campus near Phoenix Marketcity and Guru Nanak College—plus dedicated Study Abroad & IELTS counselling under one roof."
        primaryCtaLabel="Book Free Velachery Demo Class"
        leadPlace="SEO Landing — Velachery Campus"
        branchInfo={{
          title: "Velachery Branch (IT + Study Abroad)",
          address: "52/159, Velachery Rd, next to Guru Nanak College, near Phoenix Marketcity, Anna Garden, Velachery, Chennai, Tamil Nadu 600042",
          phoneDisplay: "+91 98787 98797 (IT) · +91 85980 95980 (Study Abroad)",
          phoneHref: "+919878798797",
          timings: "Weekday & Weekend Offline + Live Online Batches",
        }}
        highlights={[
          { title: "Accessible Velachery Location", desc: "Steps from Guru Nanak College and Phoenix Marketcity with easy connectivity from Guindy, Adyar, Taramani and OMR." },
          { title: "Small-Batch Practical Labs", desc: "Code live with working IT trainers rather than passive slide lectures, with individual code reviews." },
          { title: "Tamil & English Mentor Support", desc: "Clear technical explanations delivered in both Tamil and English for confident interview readiness." },
          { title: "100% Job Guarantee Career Tracks*", desc: "Structured flagship paths in MERN, MEAN, .NET Angular, Data Analytics, AI/ML, Testing and AWS DevOps." },
          { title: "Study Abroad Desk in Velachery", desc: "Exclusive overseas admissions and IELTS/PTE/Duolingo coaching available directly at our Velachery centre." },
          { title: "Real Project & GitHub Portfolio", desc: "Graduate with deployable industry projects, resume optimization and structured mock technical rounds." },
        ]}
        featuredCourses={[
          { title: "Generative AI Training in Velachery", tag: "Trending AI", desc: "LLMs, Prompt Engineering, LangChain agents and RAG project deployment.", href: getCourseBranchPath("generative-ai-training-in-chennai", "velachery"), crmName: "GEN AI" },
          { title: "MERN Stack Development Training in Velachery", tag: "Job Guarantee Track", desc: "MongoDB, Express, React and Node.js full stack apps with placement support.", href: getCourseBranchPath("mern-stack-training-in-chennai", "velachery"), crmName: "MERN" },
          { title: "Data Analytics Training in Velachery", tag: "High Demand", desc: "Advanced Excel, SQL, Power BI, Tableau and Python business analytics.", href: getCourseBranchPath("data-analytics-training-in-chennai", "velachery"), crmName: "Data Analytics" },
          { title: "Automation Testing Training in Velachery", tag: "QA Career", desc: "Selenium Java, Playwright TypeScript, Postman API and CI/CD pipelines.", href: getCourseBranchPath("automation-testing-training-in-chennai", "velachery"), crmName: "Playwright" },
          { title: "AWS & DevOps Training in Velachery", tag: "Cloud Track", desc: "AWS cloud labs, Docker, Kubernetes, Jenkins and Terraform automation.", href: getCourseBranchPath("aws-devops-training-in-chennai", "velachery"), crmName: "AWS" },
          { title: "IELTS Coaching in Velachery", tag: "Study Abroad", desc: "Structured Listening, Reading, Writing and Speaking prep with overseas university guidance.", href: "/ielts-coaching-in-chennai", crmName: "IELTS" },
        ]}
        faqs={[
          { q: "Where is Urbancode located in Velachery?", a: "Our Velachery campus is located at 52/159, Velachery Rd, next to Guru Nanak College and near Phoenix Marketcity, Anna Garden, Velachery, Chennai 600042." },
          { q: "Which courses are offered at the Velachery branch?", a: "We conduct classroom batches for Full Stack Development (MERN, MEAN, Python, Java, .NET Angular), Generative AI, Data Analytics, Data Engineering, Software Testing, AWS DevOps, Medical Coding and Kids Coding, as well as Study Abroad & IELTS/PTE/Duolingo counselling." },
          { q: "Do you offer weekend batches for working professionals in Velachery?", a: "Yes. Both weekday and weekend classroom and live online batch schedules are available." },
        ]}
      />
    </>
  );
}
