import { SITE_URL, DEFAULT_OG_IMAGE } from "../../lib/siteConfig";

const URL = `${SITE_URL}/pte-coaching-in-chennai`;

export const metadata = {
  title: "PTE Academic Coaching in Chennai (Velachery) | Urbancode",
  description:
    "PTE Academic coaching in Velachery, Chennai and live online. Practise Speaking, Writing, Reading and Listening tasks across the 10–90 score scale.",
  keywords: [
    "PTE coaching in Chennai",
    "PTE training in Velachery",
    "PTE Academic preparation Chennai",
    "PTE coaching centre Chennai",
    "Urbancode Study Abroad PTE",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: "PTE Coaching in Chennai (Velachery) | Urbancode",
    description:
      "Computer-based PTE Academic coaching and mock diagnostics with Study Abroad consultancy in Velachery, Chennai.",
    url: URL,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "PTE Coaching in Chennai (Velachery) | Urbancode",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function PteCoachingLayout({ children }) {
  return children;
}
