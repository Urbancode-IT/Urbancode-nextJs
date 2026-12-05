// app/contact-us/page.jsx

import { Suspense } from "react";
import ContactUs from "../components/contact/ContactUs";
import {
  BRANCHES,
  getBranchBySlug,
} from "@/lib/branchSeo.mjs";
import { SITE_URL } from "@/lib/siteConfig";

const defaultMetadata = {
  title: "Contact Urbancode | IT Training in Velachery, Pallikaranai & Tirunelveli",
  description:
    "Contact Urbancode Edutech for IT courses and counselling. Visit classroom branches in Velachery, Pallikaranai (Chennai) and Tirunelveli, or join live online batches across Tamil Nadu. Ask about courses, internships and Study Abroad guidance in Velachery.",
  keywords: [
    "Contact Urbancode Chennai",
    "Urbancode Velachery",
    "Urbancode Pallikaranai",
    "Urbancode Tirunelveli",
    "IT training institute contact",
    "software course admission Chennai",
    "software course admission Tirunelveli",
    "coding institute phone number Tirunelveli",
    "Urbancode Edutech contact details",
    "Internship and placement support Chennai",
    "Study Abroad consultants Velachery",
  ],
  alternates: {
    canonical: "https://www.urbancode.in/contact-us",
  },
  openGraph: {
    title: "Contact Urbancode | Velachery, Pallikaranai & Tirunelveli",
    description:
      "Reach Urbancode Edutech for offline IT training in Velachery, Pallikaranai and Tirunelveli, live online classes, internships and Study Abroad counselling in Velachery.",
    url: "https://www.urbancode.in/contact-us",
    siteName: "Urbancode Edutech",
    images: [
      {
        url: "https://www.urbancode.in/images/og/contact-us.jpg",
        width: 1200,
        height: 630,
        alt: "Contact Urbancode Edutech - Chennai & Tirunelveli IT Institute",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export async function generateMetadata({ searchParams }) {
  const { branchSlug } = await searchParams;
  const branch = getBranchBySlug(branchSlug);
  if (!branch) return defaultMetadata;

  const title = `Contact Urbancode ${branch.fullName} | IT Training`;
  const description =
    `Contact Urbancode Edutech for IT courses, admissions, and placement assistance ` +
    `at our ${branch.fullName} branch.`;
  const url = `https://www.urbancode.in/contact-us/${branch.slug}`;

  return {
    ...defaultMetadata,
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      ...defaultMetadata.openGraph,
      title,
      description,
      url,
    },
  };
}

export default async function ContactUsPage({ searchParams }) {
  const { branchSlug } = await searchParams;
  const branch = getBranchBySlug(branchSlug);
  const contactBranches = branch ? [branch] : Object.values(BRANCHES);
  const contactSchema = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "Urbancode Edutech",
    url: branch
      ? `${SITE_URL}/contact-us/${branch.slug}`
      : `${SITE_URL}/contact-us`,
    logo: `${SITE_URL}/images/logo.png`,
    description: branch
      ? `Urbancode Edutech provides IT and coding training at its ${branch.fullName} branch.`
      : "Urbancode Edutech provides IT and coding training at its Velachery, Pallikaranai and Tirunelveli branches.",
    address: contactBranches.map((item) => ({
      "@type": "PostalAddress",
      streetAddress: item.streetAddress,
      addressLocality: item.city,
      addressRegion: "Tamil Nadu",
      postalCode: item.postalCode,
      addressCountry: "IN",
    })),
    contactPoint: contactBranches.map((item) => ({
      "@type": "ContactPoint",
      telephone: item.phoneDisplay,
      contactType: "customer support",
      areaServed: item.city,
      availableLanguage: ["en", "ta"],
    })),
    sameAs: [
      "https://www.facebook.com/profile.php?id=61563183054002#",
      "https://www.instagram.com/urbancode_edutech/",
      "https://www.linkedin.com/company/urbanc0de",
    ],
  };

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Suspense fallback={<div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>}>
        <ContactUs
          branch={branch}
          redirectUrl={branch ? `/thankyou/${branch.slug}` : "/thankyou"}
        />
      </Suspense>
    </>
  );
}
