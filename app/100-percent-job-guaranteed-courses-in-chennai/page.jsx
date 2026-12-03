import SeoLandingPage from "@/app/components/common/SeoLandingPage";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";

const URL = `${SITE_URL}/100-percent-job-guaranteed-courses-in-chennai`;

export const metadata = {
  title: "100% Job Guaranteed Courses in Chennai | IT Career Tracks | Urbancode",
  description:
    "Explore career-focused 100% Job Guaranteed IT courses in Chennai at Urbancode. MERN Stack, MEAN Stack, .NET Angular, Data Analytics, AI & ML, Automation Testing & AWS DevOps with eligibility terms, projects & interview drives.",
  keywords: [
    "100% job guaranteed courses in Chennai",
    "Job guaranteed IT courses in Chennai",
    "IT courses with placement guarantee Chennai",
    "MERN stack course with placement Chennai",
    "Software testing placement courses Chennai",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "100% Job Guaranteed Courses in Chennai | Urbancode",
    description:
      "7 flagship career tracks in Chennai and live online with live projects, mock technical interviews and written placement guarantee criteria.",
    url: URL,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
};

export default function JobGuaranteedCoursesChennaiPage() {
  return (
    <SeoLandingPage
      eyebrow="Flagship Career Programs · Written Eligibility Terms*"
      h1="100% Job Guaranteed IT Courses in Chennai"
      subtitle="Transition smoothly into software development, data analytics, QA automation or cloud DevOps roles with Urbancode's 7 career-guarantee programs. Train in Velachery, Pallikaranai, Tirunelveli or live online with real-time capstone builds, 1-on-1 mock interviews and dedicated placement drives."
      primaryCtaLabel="Check Eligibility & Book Free Demo"
      leadPlace="SEO Landing — 100% Job Guaranteed Courses Chennai"
      highlights={[
        { title: "Clear Milestone-Based Criteria*", desc: "*100% job guarantee applies to eligible learners completing attendance, capstone projects and internal technical assessments." },
        { title: "Real Production Capstone Builds", desc: "Ship portfolio-grade repositories reviewed line-by-line by working software engineers." },
        { title: "Technical & HR Mock Interviews", desc: "Practice live coding, SQL queries, system architecture and behavioural interviews before recruiter rounds." },
        { title: "Resume, LinkedIn & GitHub Prep", desc: "ATS-friendly technical resumes and verifiable GitHub profiles crafted with trainer supervision." },
        { title: "Bilingual Tamil & English Support", desc: "Clear concept mastery for freshers and non-IT graduates without language barriers." },
        { title: "4 Training Modes Across Tamil Nadu", desc: "Join offline in Velachery, Pallikaranai or Tirunelveli, or attend live interactive online cohorts." },
      ]}
      featuredCourses={[
        { title: "MERN Stack Development Training in Chennai", tag: "100% Job Guarantee*", desc: "MongoDB, Express.js, React and Node.js with modern AI coding assistants & REST APIs.", href: "/mern-stack-training-in-chennai", crmName: "MERN" },
        { title: "MEAN Stack Development Training in Chennai", tag: "100% Job Guarantee*", desc: "TypeScript, Angular SPA architecture, Node.js microservices and MongoDB.", href: "/mean-stack-training-in-chennai", crmName: "MEAN" },
        { title: ".NET Full Stack with Angular in Chennai", tag: "100% Job Guarantee*", desc: "C#, ASP.NET Core 8 Web API, Entity Framework Core, SQL Server and Angular.", href: "/dotnet-angular-training-in-chennai", crmName: ".NET Angular" },
        { title: "Data Analytics Training in Chennai", tag: "100% Job Guarantee*", desc: "Advanced Excel, SQL querying, Power BI, Tableau and Python Pandas reporting.", href: "/data-analytics-training-in-chennai", crmName: "Data Analytics" },
        { title: "AI & Machine Learning Training in Chennai", tag: "100% Job Guarantee*", desc: "Python, predictive algorithms, Scikit-learn, TensorFlow, PyTorch and NLP.", href: "/ai-and-machine-learning-training-in-chennai", crmName: "AIML" },
        { title: "Automation Testing Training in Chennai", tag: "100% Job Guarantee*", desc: "Selenium WebDriver, Playwright TypeScript, Postman API and Jenkins CI QA.", href: "/automation-testing-training-in-chennai", crmName: "Playwright" },
        { title: "AWS & DevOps Training in Chennai", tag: "100% Job Guarantee*", desc: "AWS architecture, Linux, Docker, Kubernetes, Terraform and CI/CD pipelines.", href: "/aws-devops-training-in-chennai", crmName: "AWS" },
      ]}
      faqs={[
        { q: "How does the 100% job guarantee program work at Urbancode?", a: "Learners who maintain prescribed attendance, complete all assigned live capstone projects on schedule, clear mock technical evaluations, and participate actively in scheduled recruitment drives qualify under our written placement guarantee terms." },
        { q: "Can non-IT or career-gap graduates enrol?", a: "Yes. Tracks such as Data Analytics, Automation Testing, Python Full Stack and MERN Stack begin from fundamentals with extra mentor check-ins so non-IT graduates and career switchers can build strong readiness." },
        { q: "How can I check eligibility and fee details?", a: "Book a free 1-on-1 counselling session via the form on this page or visit our Velachery, Pallikaranai or Tirunelveli branches to review written terms and batch schedules." },
      ]}
    />
  );
}
