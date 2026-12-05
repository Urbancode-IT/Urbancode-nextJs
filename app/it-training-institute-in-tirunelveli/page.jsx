import SeoLandingPage from "@/app/components/common/SeoLandingPage";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";
import { getCourseBranchPath } from "@/lib/branchSeo.mjs";

const URL = `${SITE_URL}/it-training-institute-in-tirunelveli`;

export const metadata = {
  title: "IT Training Institute in Tirunelveli | Software Courses | Urbancode",
  description:
    "Job-oriented IT training institute in Tirunelveli (South Bye Pass Road). Learn Full Stack, Python, Java, Data Analytics, AWS & Testing with Tamil/English mentorship & placement assistance.",
  keywords: [
    "IT training institute in Tirunelveli",
    "Software training in Tirunelveli",
    "Full stack course Tirunelveli",
    "Python training institute Tirunelveli",
    "Software testing course Tirunelveli",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "IT Training Institute in Tirunelveli | Urbancode Edutech",
    description:
      "Classroom IT & coding training in Tirunelveli at Fab Sapphire Towers, South Bye Pass Road with industry-focused projects.",
    url: URL,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
};

export default function TirunelveliTrainingPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Urbancode Edutech — Tirunelveli Campus",
    url: URL,
    telephone: "+91 9967699674",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Fab Sapphire Towers, No.29/5, 4th Floor, South Bye Pass Road",
      addressLocality: "Tirunelveli",
      addressRegion: "TN",
      postalCode: "627005",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SeoLandingPage
        branchSlug="tirunelveli"
        eyebrow="Tirunelveli Campus · South Tamil Nadu"
        h1="IT & Coding Training Institute in Tirunelveli"
        subtitle="Learn Full Stack Development, Python, Data Analytics, Software Testing and Cloud DevOps in Tirunelveli at our South Bye Pass Road campus—with Tamil & English mentoring, real-time projects and pan-India placement assistance."
        primaryCtaLabel="Book Free Tirunelveli Demo"
        leadPlace="SEO Landing — Tirunelveli Campus"
        branchInfo={{
          title: "Tirunelveli Branch",
          address: "Fab Sapphire Towers, No.29/5, 4th Floor, South Bye Pass Road, Tirunelveli, Tamil Nadu 627005",
          phoneDisplay: "+91 99676 99674",
          phoneHref: "+919967699674",
          timings: "Offline Classroom + Live Online Sessions",
        }}
        highlights={[
          { title: "Industry-Ready Training in Tirunelveli", desc: "Learn current software and cloud skills through structured coursework, practical projects and mentoring at our Tirunelveli campus." },
          { title: "Comfortable Tamil & English Coaching", desc: "Supportive mentors explain logic, debugging and system design clearly in both Tamil and English." },
          { title: "Central Tirunelveli Access", desc: "Located at Fab Sapphire Towers on South Bye Pass Road for college students and graduates across Tirunelveli & Tuticorin." },
          { title: "Hands-On Portfolio Projects", desc: "Build real web, data and automation projects hosted on GitHub to stand out to local and pan-India recruiters." },
          { title: "Placement Drives & Mock Interviews", desc: "Prepare through technical coding drills, HR mock interviews and hiring referrals." },
          { title: "Kids Coding Programs", desc: "Dedicated Scratch, Python Core, Web Development and AI foundations for school students." },
        ]}
        featuredCourses={[
          { title: "Core Python & AI Foundations", tag: "Fresher Choice", desc: "Start programming from scratch and progress toward Data Science & Full Stack.", href: getCourseBranchPath("core-python-training-in-chennai", "tirunelveli"), crmName: "Core Python" },
          { title: "MERN Stack Development", tag: "Job Guarantee Track", desc: "Full stack React, Node.js, Express and MongoDB with real projects.", href: getCourseBranchPath("mern-stack-training-in-chennai", "tirunelveli"), crmName: "MERN" },
          { title: "Data Analytics & Power BI", tag: "Analytics Track", desc: "Excel, SQL, Power BI dashboards and Python reporting.", href: getCourseBranchPath("data-analytics-training-in-chennai", "tirunelveli"), crmName: "Data Analytics" },
          { title: "Software Testing & Automation", tag: "QA Track", desc: "Manual testing, Java Selenium, Playwright and API automation.", href: getCourseBranchPath("automation-testing-training-in-chennai", "tirunelveli"), crmName: "Playwright" },
          { title: "Java Full Stack Development", tag: "Enterprise IT", desc: "Core Java, Spring Boot backend APIs and responsive frontend UIs.", href: getCourseBranchPath("java-full-stack-development-training-in-chennai", "tirunelveli"), crmName: "Java Fullstack" },
          { title: "Kids Coding Courses in Tirunelveli", tag: "Ages 7–14", desc: "Fun game-based Python, Web Design, C/C++ and SQL for students.", href: getCourseBranchPath("junior-web-development-kids-training-in-chennai", "tirunelveli"), crmName: "Core Python for Kids" },
        ]}
        faqs={[
          { q: "Where is Urbancode in Tirunelveli?", a: "Our Tirunelveli branch is on the 4th Floor of Fab Sapphire Towers, No.29/5, South Bye Pass Road, Tirunelveli 627005. Call +91 99676 99674 for batch details." },
          { q: "Do Tirunelveli students receive local placement support?", a: "Yes. Tirunelveli learners receive mock interview training, GitHub portfolio reviews and referrals to hiring opportunities across Tirunelveli, Coimbatore, Bengaluru and remote teams." },
          { q: "Is Study Abroad counselling available in Tirunelveli?", a: "In-person Study Abroad counselling is based at our Velachery branch, while Tirunelveli students can connect with our overseas counsellors online." },
        ]}
      />
    </>
  );
}
