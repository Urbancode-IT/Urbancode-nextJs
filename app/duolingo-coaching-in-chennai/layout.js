import { SITE_URL, DEFAULT_OG_IMAGE } from "../../lib/siteConfig";

const URL = `${SITE_URL}/duolingo-coaching-in-chennai`;

export const metadata = {
  title: "Duolingo Coaching in Chennai (DET Prep) | Velachery | Urbancode",
  description:
    "Duolingo English Test (DET) coaching in Velachery, Chennai & live online. Train across adaptive Literacy, Comprehension, Conversation & Production (10–160 scale) with Study Abroad consultancy support.",
  keywords: [
    "Duolingo coaching in Chennai",
    "Duolingo English Test preparation Chennai",
    "DET coaching in Velachery",
    "Duolingo training centre Chennai",
    "Urbancode Study Abroad Duolingo",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "Duolingo Coaching in Chennai (Velachery) | Urbancode",
    description:
      "Adaptive Duolingo English Test preparation and sample speaking/writing practice at Urbancode Velachery, Chennai.",
    url: URL,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Duolingo Coaching in Chennai (Velachery) | Urbancode",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function DuolingoCoachingLayout({ children }) {
  return children;
}
