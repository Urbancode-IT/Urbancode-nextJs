import { SITE_URL, DEFAULT_OG_IMAGE } from "../../lib/siteConfig";

const COUNTRIES = {
  usa: {
    name: "USA",
    title: "Study in USA from Chennai (Velachery) | Urbancode Study Abroad",
    description:
      "Study in the USA with Urbancode Study Abroad in Velachery, Chennai. Get university shortlisting, SOP guidance, IELTS prep support and visa documentation counselling for Tamil Nadu students.",
  },
  uk: {
    name: "UK",
    title: "Study in UK from Chennai (Velachery) | Urbancode Study Abroad",
    description:
      "UK admissions support from Urbancode Study Abroad in Velachery, Chennai. Course selection, IELTS prep guidance, applications and visa documentation support for Tamil Nadu students.",
  },
  canada: {
    name: "Canada",
    title: "Study in Canada from Chennai (Velachery) | Urbancode Study Abroad",
    description:
      "Canada study abroad consultants in Velachery, Chennai helping Tamil Nadu students with college shortlisting, applications, IELTS/PTE prep guidance and visa documentation support.",
  },
  australia: {
    name: "Australia",
    title: "Study in Australia from Chennai (Velachery) | Urbancode Study Abroad",
    description:
      "Australia university admissions and visa documentation guidance from Urbancode Study Abroad in Velachery, Chennai for Tamil Nadu students.",
  },
  germany: {
    name: "Germany",
    title: "Study in Germany from Chennai (Velachery) | Urbancode Study Abroad",
    description:
      "Germany study abroad counselling in Velachery, Chennai for public universities, applications, language/IELTS guidance and visa documentation support.",
  },
  ireland: {
    name: "Ireland",
    title: "Study in Ireland from Chennai (Velachery) | Urbancode Study Abroad",
    description:
      "Ireland education consultants in Velachery, Chennai offering admissions guidance, IELTS support and visa documentation counselling for Tamil Nadu applicants.",
  },
  "new-zealand": {
    name: "New Zealand",
    title: "Study in New Zealand from Chennai (Velachery) | Urbancode Study Abroad",
    description:
      "New Zealand study abroad guidance from Velachery, Chennai covering universities, applications, IELTS coaching support and visa documentation counselling.",
  },
  singapore: {
    name: "Singapore",
    title: "Study in Singapore from Chennai (Velachery) | Urbancode Study Abroad",
    description:
      "Singapore education consultants in Velachery, Chennai helping with institute shortlisting, applications and visa documentation guidance.",
  },
};

export function getCountryMetadata(slug) {
  const c = COUNTRIES[slug];
  if (!c) {
    return {
      title: "Study Abroad | Urbancode",
      description: "Study abroad consultants in Velachery, Chennai.",
    };
  }
  const url = `${SITE_URL}/study-abroad/${slug}`;
  return {
    title: c.title,
    description: c.description,
    keywords: [
      `study in ${c.name} from Chennai`,
      `study in ${c.name} Tamil Nadu`,
      "study abroad consultants Velachery",
      "study abroad consultants Chennai",
      "Urbancode Study Abroad",
      "IELTS coaching Chennai",
    ],
    alternates: { canonical: url },
    openGraph: {
      title: c.title,
      description: c.description,
      url,
      siteName: "Urbancode Edutech",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: c.title,
      description: c.description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export const STUDY_ABROAD_COUNTRY_SLUGS = Object.keys(COUNTRIES);
