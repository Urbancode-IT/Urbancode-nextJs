import CollegeProgramsClient from "./CollegeProgramsClient";

export const metadata = {
  title: "College Programs | Urbancode Training & Solutions",
  description:
    "Industry-ready college bootcamps and workshops — from 1-day intensives to year-long placement programs covering Full Stack, AI, Cloud and DevOps.",
  alternates: {
    canonical: "https://www.urbancode.in/college-programs",
  },
  openGraph: {
    title: "College Programs | Urbancode",
    description:
      "Practical bootcamps and workshops for college students — Full Stack, AI, Cloud and placement-focused training.",
    url: "https://www.urbancode.in/college-programs",
    siteName: "Urbancode Edutech",
    type: "website",
  },
};

export default function CollegeProgramsPage() {
  return <CollegeProgramsClient />;
}
