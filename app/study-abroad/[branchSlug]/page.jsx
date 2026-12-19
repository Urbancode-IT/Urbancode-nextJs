import { notFound } from "next/navigation";
import NewStudyAbroadPage from "@/app/components/StudyAbroad/v2/NewStudyAbroadPage";
import { BRANCHES, getBranchBySlug } from "@/lib/branchSeo.mjs";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";

const STUDY_ABROAD_BRANCHES = Object.values(BRANCHES).filter(
  (branch) => branch.services.studyAbroad
);

export function generateStaticParams() {
  return STUDY_ABROAD_BRANCHES.map((branch) => ({
    branchSlug: branch.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { branchSlug } = await params;
  const branch = getBranchBySlug(branchSlug);
  if (!branch?.services.studyAbroad) {
    return {
      title: "Page not found | Urbancode",
      robots: { index: false, follow: false },
    };
  }

  const url = `${SITE_URL}/study-abroad/${branch.slug}`;
  const title = `Study Abroad Consultancy in ${branch.fullName} | Urbancode`;
  const description =
    `Get Study Abroad counselling at Urbancode ${branch.fullName}. ` +
    "Explore destination guidance, university applications, IELTS preparation and documentation support.";

  return {
    title,
    description,
    keywords: [
      `Study Abroad consultancy in ${branch.fullName}`,
      `overseas education counselling ${branch.name}`,
      "Urbancode Study Abroad",
    ],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Urbancode Edutech",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: title }],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
    robots: { index: true, follow: true },
  };
}

export default async function BranchStudyAbroadPage({ params }) {
  const { branchSlug } = await params;
  const branch = getBranchBySlug(branchSlug);
  if (!branch?.services.studyAbroad) notFound();

  const url = `${SITE_URL}/study-abroad/${branch.slug}`;
  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Study Abroad",
        item: `${SITE_URL}/study-abroad`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `Study Abroad in ${branch.fullName}`,
        item: url,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumb).replace(/</g, "\\u003c"),
        }}
      />
      <NewStudyAbroadPage locationName={branch.fullName} />
    </>
  );
}
