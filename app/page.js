import NewHomePage from './components/Home/v2/NewHomePage';
import { SITE_URL, DEFAULT_OG_IMAGE } from '../lib/siteConfig';
import { getBranchBySlug } from '@/lib/branchSeo.mjs';
import { getHreflang } from '@/lib/i18n/locales.mjs';

const defaultMetadata = {
  title: "IT Training Institute in Chennai & Study Abroad | Urbancode",
  description:
    "Job-oriented IT and non-IT courses in Chennai: classroom batches in Velachery, Pallikaranai and Tirunelveli, live online classes and Study Abroad help.",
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
    title: "IT Training Institute in Chennai & Study Abroad | Urbancode",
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
    title: "IT Training Institute in Chennai & Study Abroad | Urbancode",
    description:
      "Online and classroom IT courses with career guarantee tracks in Chennai, plus Study Abroad consultancy in Velachery.",
    images: [DEFAULT_OG_IMAGE],
  },
  alternates: {
    canonical: `${SITE_URL}/`,
    languages: getHreflang("/"),
  },
};

export async function generateMetadata({ searchParams }) {
  const { branchSlug } = await searchParams;
  const branch = getBranchBySlug(branchSlug);
  if (!branch) return defaultMetadata;

  const title = branch.services.studyAbroad
    ? `IT Courses & Study Abroad in ${branch.fullName} | Urbancode`
    : `IT Courses in ${branch.fullName} | Classroom & Online | Urbancode`;
  const description =
    `Explore classroom IT training in ${branch.fullName}, online courses, ` +
    "Tamil and English mentoring, placement assistance, and Study Abroad guidance in Velachery.";
  const localizeBranchText = (text) =>
    text.replace(/\bChennai\b/gi, branch.fullName);
  const url = `${SITE_URL}/${branch.slug}`;

  return {
    ...defaultMetadata,
    title,
    description,
    keywords: defaultMetadata.keywords.map(localizeBranchText),
    openGraph: {
      ...defaultMetadata.openGraph,
      title,
      description,
      url,
      images: defaultMetadata.openGraph.images.map((image) => ({
        ...image,
        alt: localizeBranchText(image.alt),
      })),
    },
    twitter: { ...defaultMetadata.twitter, title, description },
    alternates: { canonical: url },
  };
}

export default async function HomePage({ searchParams }) {
  const { branchSlug } = await searchParams;
  return <NewHomePage branch={getBranchBySlug(branchSlug)} />;
}
