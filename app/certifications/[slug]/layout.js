import { certifications } from "@/app/data/certificationData";
import { SITE_URL, DEFAULT_OG_IMAGE } from "../../../lib/siteConfig";
import RelatedCertifications from "./RelatedCertifications";
import { fitDescription, fitTitle } from "../../../lib/seoText.mjs";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = certifications?.[slug];
  const name = data?.title || data?.name || slug?.replace(/-/g, " ");
  const title = fitTitle([
    `${name} Certification Training in Chennai | Urbancode`,
    `${name} Certification Training in Chennai`,
    `${name} Training in Chennai | Urbancode`,
    `${name} Training in Chennai`,
    `${name} Certification | Urbancode`,
    `${name} | Urbancode`,
  ]);
  const description = fitDescription(
    data?.seoDescription ||
      data?.description ||
      `${name} certification training at Urbancode Edutech, Chennai, with mentor-led exam preparation.`
  );
  const url = `${SITE_URL}/certifications/${slug}`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630 }],
    },
  };
}

export default async function Layout({ children, params }) {
  const { slug } = await params;
  return (
    <>
      {children}
      <RelatedCertifications currentSlug={slug} />
    </>
  );
}
