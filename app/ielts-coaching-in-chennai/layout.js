import { SITE_URL, DEFAULT_OG_IMAGE } from "../../lib/siteConfig";

const URL = `${SITE_URL}/ielts-coaching-in-chennai`;

export const metadata = {
  title: "IELTS Coaching in Chennai (Velachery) | Academic & General | Urbancode",
  description:
    "Structured IELTS coaching in Velachery, Chennai & live online. Master Listening, Reading, Writing and Speaking (Band 0–9) with 30h/20h/12h tracks, mock tests and Study Abroad consultancy support.",
  keywords: [
    "IELTS coaching in Chennai",
    "IELTS training in Velachery",
    "IELTS Academic and General Training Chennai",
    "IELTS preparation centre Chennai",
    "Urbancode Study Abroad IELTS",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "IELTS Coaching in Chennai (Velachery) | Urbancode",
    description:
      "Module-by-module IELTS preparation, full mock tests and feedback at Urbancode Study Abroad consultancy in Velachery, Chennai.",
    url: URL,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IELTS Coaching in Chennai (Velachery) | Urbancode",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function IeltsCoachingLayout({ children }) {
  return children;
}
