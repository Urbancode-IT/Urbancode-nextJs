import NewHomePage from './components/Home/v2/NewHomePage';
import { SITE_URL, DEFAULT_OG_IMAGE } from '../lib/siteConfig';

export const metadata = {
  title: "IT Training Institute & Study Abroad Consultancy in Chennai | Urbancode",
  description:
    "Explore IT and non-IT courses with 100% job guarantee pathways plus Study Abroad consultancy at Urbancode, Chennai. Classroom training in Velachery, Pallikaranai & Tirunelveli, live online batches, and overseas education guidance in Velachery.",
  verification: {
    google: "WEXErXa5JBg5hZPCEKFY_g1UVf9R3AxHCZYgQWjQspY",
  },
  keywords: [
    "IT training institute in Chennai",
    "Study Abroad consultants in Chennai",
    "Software training and study abroad consultancy Chennai",
    "100% job guaranteed courses in Chennai",
    "Generative AI training in Chennai",
    "IT training in Velachery",
    "IT training in Pallikaranai",
    "IT training in Tirunelveli",
    "Full stack developer course in Chennai",
    "Data analytics training in Chennai",
    "Automation testing training in Chennai",
    "Study Abroad Velachery",
  ],
  openGraph: {
    title: "IT Training Institute & Study Abroad Consultancy in Chennai | Urbancode",
    description:
      "Job-ready IT courses in Chennai and Tirunelveli with Tamil/English mentorship, live projects and 100% job guarantee tracks, plus Study Abroad consultancy in Velachery.",
    url: `${SITE_URL}/`,
    siteName: "Urbancode Edutech",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Urbancode Edutech IT training institute and Study Abroad consultancy in Chennai",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Training Institute & Study Abroad Consultancy in Chennai | Urbancode",
    description:
      "Online and classroom IT courses with career guarantee tracks in Chennai, plus Study Abroad consultancy in Velachery.",
    images: [DEFAULT_OG_IMAGE],
  },
  alternates: {
    canonical: `${SITE_URL}/`,
  },
};

export default function HomePage() {
  return <NewHomePage />;
}
