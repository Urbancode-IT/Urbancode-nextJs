import { ALL_INTERVIEW_ENTRIES } from "@/app/data/interviewQuestions";
import InterviewHubClient from "./InterviewHubClient";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";

const URL = `${SITE_URL}/interview-questions`;

export const metadata = {
  title: "IT & Career Interview Questions & Practical Prep | Urbancode Chennai",
  description:
    "Explore 820+ tricky, scenario-based interview questions across 82 courses at Urbancode Edutech. Practical mock interview training in Velachery, Pallikaranai, Tirunelveli and live online.",
  keywords: [
    "IT interview questions and answers",
    "Practical interview preparation Chennai",
    "Full stack interview questions",
    "Generative AI interview questions",
    "Software testing Playwright Selenium interview questions",
    "Urbancode Edutech",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "IT & Career Interview Questions & Practical Prep | Urbancode",
    description:
      "820+ real-world technical and career interview questions across 82 programs with practical mock interview training.",
    url: URL,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
};

export default function InterviewQuestionsHubPage() {
  return <InterviewHubClient entries={ALL_INTERVIEW_ENTRIES} />;
}
