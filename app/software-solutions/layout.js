import { SITE_URL, DEFAULT_OG_IMAGE } from "../../lib/siteConfig";

export const metadata = {
  title: "Software solutions | Urbancode",
  description:
    "Websites and digital products designed and built by Urbancode. Explore selected client work, services, and how to start a project.",
  alternates: { canonical: `${SITE_URL}/software-solutions` },
  openGraph: {
    title: "Software solutions | Urbancode Edutech",
    description: "Websites and digital products designed and built by Urbancode.",
    url: `${SITE_URL}/software-solutions`,
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
  },
};

export default function Layout({ children }) {
  return children;
}
