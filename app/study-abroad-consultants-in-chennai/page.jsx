import SeoLandingPage from "@/app/components/common/SeoLandingPage";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";

const URL = `${SITE_URL}/study-abroad-consultants-in-chennai`;

export const metadata = {
  title: "Study Abroad Consultants in Chennai | Velachery Overseas Desk | Urbancode",
  description:
    "Trusted Study Abroad consultants in Velachery, Chennai. Get honest university shortlisting, SOP reviews, scholarship research, IELTS/PTE/Duolingo prep and student visa guidance for UK, USA, Canada, Australia, Germany & Ireland.",
  keywords: [
    "Study abroad consultants in Chennai",
    "Overseas education consultants in Velachery",
    "Study in UK USA Canada Germany consultants Chennai",
    "MBBS abroad guidance Chennai",
    "IELTS and study abroad Chennai",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "Study Abroad Consultants in Chennai | Urbancode Velachery",
    description:
      "End-to-end study abroad counselling, English test preparation & transparent visa file guidance at Urbancode Velachery.",
    url: URL,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
};

export default function StudyAbroadConsultantsChennaiPage() {
  return (
    <SeoLandingPage
      eyebrow="Urbancode Study Abroad · Velachery, Chennai"
      h1="Study Abroad Consultants in Chennai — Transparent Global Admissions Guidance"
      subtitle="Plan your Bachelor's, Master's or MBBS abroad with dedicated overseas education counsellors at our Velachery, Chennai centre. From profile evaluation and university shortlisting to SOP drafting, IELTS/PTE/Duolingo prep and student visa filing—zero false guarantees."
      primaryCtaLabel="Book Free Study Abroad Counselling"
      courseNameForForm="Study Abroad"
      isSelectMode={false}
      useCourseEnquiryApi={false}
      leadPlace="SEO Landing — Study Abroad Consultants Chennai"
      branchInfo={{
        title: "Study Abroad Desk (Velachery Only)",
        address: "52/159, Velachery Rd, next to Guru Nanak College, near Phoenix Marketcity, Anna Garden, Velachery, Chennai 600042",
        phoneDisplay: "+91 85980 95980",
        phoneHref: "+918598095980",
        timings: "In-Person Velachery Desk & Virtual Counselling",
      }}
      highlights={[
        { title: "Unbiased Profile Evaluation", desc: "Realistic shortlisting across GPA, backlog history, budget and career goals across 8 major countries." },
        { title: "Statement of Purpose & LOR Support", desc: "Guided SOP editing tailored to specific university departments without generic templates." },
        { title: "In-House IELTS, PTE & Duolingo Prep", desc: "Coordinated score coaching aligned directly with upcoming university application deadlines." },
        { title: "Education Loan & Scholarship Info", desc: "Guidance on checking merit scholarships and preparing documents for bank loan applications." },
        { title: "Visa Documentation Checklists", desc: "Structured financial maintenance reviews, GTE/Genuine Student prep and interview readiness." },
        { title: "Honest Ethical Guidance", desc: "Admissions and visa outcomes depend on university/consular review and are never promised or guaranteed." },
      ]}
      featuredCourses={[
        { title: "Study in UK", tag: "1-Year Master's", desc: "UCAS undergraduate & UK postgraduate applications, CAS financial checks & Graduate Route info.", href: "/study-abroad/uk" },
        { title: "Study in USA", tag: "STEM OPT", desc: "Fall/Spring shortlisting, RA/TA research and F-1 consular interview preparation.", href: "/study-abroad/usa" },
        { title: "Study in Germany", tag: "Public Universities", desc: "APS certification guidance, uni-assist filings & Blocked Account planning.", href: "/study-abroad/germany" },
        { title: "Study in Canada", tag: "Co-op & PGWP", desc: "DLI verification, Provincial Attestation Letter timelines and study permit guidance.", href: "/study-abroad/canada" },
        { title: "Study in Australia", tag: "Go8 & ATN", desc: "CRICOS course mapping, OSHC setup and Subclass 500 financial evidence.", href: "/study-abroad/australia" },
        { title: "Study in Ireland & Singapore", tag: "Tech Hubs", desc: "1-year NFQ Level 9 Ireland Master's (Stamp 1G) & Singapore autonomous campuses.", href: "/study-abroad/ireland" },
      ]}
      faqs={[
        { q: "Where is Urbancode's Study Abroad branch located?", a: "Our Study Abroad counselling and English test preparation desk operates exclusively from our Velachery, Chennai campus near Guru Nanak College and Phoenix Marketcity." },
        { q: "Do you guarantee university admission or student visas?", a: "No ethical consultant can guarantee admission or visas—final decisions rest solely with universities and immigration authorities. We maximize file strength through honest shortlisting and thorough documentation." },
        { q: "How early should I visit before an intake?", a: "Ideally 8 to 12 months before your target Fall, September, January or February intake so you have adequate time for IELTS/PTE/DET preparation, scholarships and visa filing." },
      ]}
    />
  );
}
