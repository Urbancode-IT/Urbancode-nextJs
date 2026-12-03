import { SITE_URL, DEFAULT_OG_IMAGE } from "../../lib/siteConfig";

export const metadata = {
  title: "Study Abroad Consultants in Chennai | Velachery | Urbancode",
  description:
    "Explore overseas education with Study Abroad counselling at Urbancode, Velachery, Chennai. Get guidance on USA, UK, Canada, Australia, Germany, Ireland, New Zealand, Singapore, MBBS options, scholarships and visa documentation.",
  keywords: [
    "Study Abroad Consultants in Chennai",
    "study abroad consultants Velachery",
    "overseas education consultants Chennai",
    "IELTS coaching Chennai",
    "MBBS abroad consultants Chennai",
    "Urbancode Study Abroad",
  ],
  alternates: {
    canonical: `${SITE_URL}/study-abroad`,
  },
  openGraph: {
    title: "Study Abroad Consultants in Chennai | Velachery | Urbancode",
    description:
      "University shortlisting, applications, SOP & documentation guidance, scholarship information and visa documentation support at Urbancode Velachery, Chennai.",
    url: `${SITE_URL}/study-abroad`,
    siteName: "Urbancode Edutech",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Study Abroad Consultants in Chennai | Velachery | Urbancode",
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function StudyAbroadLayout({ children }) {
  return children;
}
