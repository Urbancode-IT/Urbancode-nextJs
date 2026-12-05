import SeoLandingPage from "@/app/components/common/SeoLandingPage";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";
import { getCourseBranchPath } from "@/lib/branchSeo.mjs";

const URL = `${SITE_URL}/it-training-institute-in-pallikaranai`;

export const metadata = {
  title: "IT Training Institute in Pallikaranai | Urbancode Edutech",
  description:
    "Practical IT & software training institute in Pallikaranai, Chennai (Kamakoti Nagar). Weekday & weekend classroom batches for Full Stack, Data Analytics, Python, Software Testing & AWS.",
  keywords: [
    "IT training institute in Pallikaranai",
    "Software training in Pallikaranai",
    "Coding classes near Medavakkam",
    "Full stack course in Pallikaranai",
    "Software testing institute Pallikaranai",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "IT Training Institute in Pallikaranai | Urbancode",
    description:
      "Classroom IT & non-IT training in Pallikaranai serving Medavakkam, Tambaram, Sholinganallur and OMR learners.",
    url: URL,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
};

export default function PallikaranaiTrainingPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Urbancode Edutech — Pallikaranai Campus",
    url: URL,
    telephone: "+91 9878798797",
    address: {
      "@type": "PostalAddress",
      streetAddress: "9/29, 5th St, Kamakoti Nagar, Pallikaranai",
      addressLocality: "Chennai",
      addressRegion: "TN",
      postalCode: "600100",
      addressCountry: "IN",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SeoLandingPage
        branchSlug="pallikaranai"
        eyebrow="Pallikaranai Campus"
        h1="IT & Software Training Institute in Pallikaranai"
        subtitle="Upgrade your technical skills close to home at our Kamakoti Nagar, Pallikaranai centre—conveniently reachable from Medavakkam, Sholinganallur, Thoraipakkam, Chrompet and OMR corridors, with weekday, weekend and live online options."
        primaryCtaLabel="Book Free Pallikaranai Demo"
        leadPlace="SEO Landing — Pallikaranai Campus"
        branchInfo={{
          title: "Pallikaranai Branch (IT Courses)",
          address: "9/29, 5th St, Kamakoti Nagar, Pallikaranai, Chennai, Tamil Nadu 600100",
          phoneDisplay: "+91 98787 98797",
          phoneHref: "+919878798797",
          timings: "Offline IT Training · Weekday & Weekend Batches",
        }}
        highlights={[
          { title: "Serving South Chennai & OMR", desc: "Ideal classroom location for learners commuting from Pallikaranai, Medavakkam, Perumbakkam, Madipakkam and OMR IT Park." },
          { title: "Project-First Practical Training", desc: "Hands-on assignments, real industry use-cases and guided GitHub portfolio builds from week one." },
          { title: "Bilingual Mentor Support", desc: "Friendly Tamil & English instruction designed to help freshers and career switchers grasp concepts quickly." },
          { title: "Flexible Batch Timings", desc: "Morning, evening and weekend classroom batches plus seamless switching to live online sessions when needed." },
          { title: "Mock Interviews & Resume Prep", desc: "Structured HR and technical interview rounds aligned to Chennai IT hiring benchmarks." },
          { title: "Dedicated Placement Drives", desc: "Access career guidance and hiring partner openings across software engineering, QA, data and cloud roles." },
        ]}
        featuredCourses={[
          { title: "Python Full Stack Development in Pallikaranai", tag: "Beginner Friendly", desc: "HTML, CSS, React, Python, Django REST Framework and SQL project builds.", href: getCourseBranchPath("python-full-stack-training-in-chennai", "pallikaranai"), crmName: "Python stack" },
          { title: "Java Full Stack Development in Pallikaranai", tag: "Enterprise Track", desc: "Core Java, Spring Boot, Microservices, React and MySQL.", href: getCourseBranchPath("java-full-stack-development-training-in-chennai", "pallikaranai"), crmName: "Java Fullstack" },
          { title: "Selenium & Playwright Testing in Pallikaranai", tag: "High Placement", desc: "Manual QA + Selenium Java, Playwright TypeScript and API testing.", href: getCourseBranchPath("selenium-training-in-chennai", "pallikaranai"), crmName: "Java Selenium" },
          { title: "Microsoft Power BI Training in Pallikaranai", tag: "BI Analytics", desc: "Data modelling, DAX calculations and interactive executive dashboards.", href: getCourseBranchPath("power-bi-training-in-chennai", "pallikaranai"), crmName: "Power BI" },
          { title: "AWS Cloud Computing in Pallikaranai", tag: "Cloud Certification", desc: "EC2, S3, VPC, IAM, Serverless Lambda and hands-on AWS deployment labs.", href: getCourseBranchPath("aws-training-in-chennai", "pallikaranai"), crmName: "AWS" },
          { title: "Medical Coding Training in Pallikaranai", tag: "Healthcare", desc: "ICD-10-CM, CPT and HCPCS Level II healthcare billing & coding.", href: getCourseBranchPath("medical-coding-training-in-chennai", "pallikaranai"), crmName: "Medical Coding" },
        ]}
        faqs={[
          { q: "Where is Urbancode Pallikaranai campus situated?", a: "Our Pallikaranai centre is located at 9/29, 5th St, Kamakoti Nagar, Pallikaranai, Chennai 600100." },
          { q: "Does Pallikaranai offer non-IT courses as well?", a: "Yes. Alongside IT programming, testing, cloud and data courses, learners can enrol in Digital Marketing, Medical Coding, Spoken English and Kids Coding tracks." },
          { q: "Are demo sessions free before enrolling?", a: "Yes, we provide free career counselling and demo classes so you can interact with our trainers before joining." },
        ]}
      />
    </>
  );
}
