// app/contact-us/page.jsx

import { Suspense } from "react";
import ContactUs from "../components/contact/ContactUs";

export const metadata = {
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

export default function ContactUsPage() {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css"
        integrity="sha512-DTOQO9RWCH3ppGqcWaEA1BIZOC6xxalwEsw9c2QQeAIftl+Vegovlnee1c9QX4TctnWMn13TZye+giMm8e2LwA=="
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
      />
      <script type="application/ld+json">
        {`
          {
            "@context": "https://schema.org",
            "@type": "EducationalOrganization",
            "name": "Urbancode Edutech",
            "url": "https://www.urbancode.in/contact-us",
            "logo": "https://www.urbancode.in/images/logo.png",
            "description": "Urbancode Edutech provides IT and coding training with classroom branches in Velachery, Pallikaranai and Tirunelveli, plus live online classes across Tamil Nadu, with internship opportunities and placement assistance.",
            "address": [
              {
                "@type": "PostalAddress",
                "streetAddress": "Velachery Main Road",
                "addressLocality": "Velachery",
                "addressRegion": "Chennai",
                "postalCode": "600042",
                "addressCountry": "IN"
              },
              {
                "@type": "PostalAddress",
                "streetAddress": "Pallikaranai",
                "addressLocality": "Chennai",
                "addressRegion": "Tamil Nadu",
                "postalCode": "600100",
                "addressCountry": "IN"
              },
              {
                "@type": "PostalAddress",
                "streetAddress": "Fab Sapphire Towers, No.29/5, 3rd Floor, South Bye Pass Road",
                "addressLocality": "Tirunelveli",
                "addressRegion": "Tamil Nadu",
                "postalCode": "627005",
                "addressCountry": "IN"
              }
            ],
            "contactPoint": [
              {
                "@type": "ContactPoint",
                "telephone": "+91-9878798797",
                "contactType": "customer support",
                "areaServed": "IN",
                "availableLanguage": ["en", "ta"]
              }
            ],
            "sameAs": [
              "https://www.facebook.com/profile.php?id=61563183054002#",
              "https://www.instagram.com/urbancode_edutech/",
              "https://www.linkedin.com/company/urbanc0de"
            ]
          }
        `}
      </script>

      <Suspense fallback={<div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Loading...</div>}>
        <ContactUs />
      </Suspense>
    </>
  );
}
