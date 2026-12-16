import CurriculumClient from "./CurriculumClient";

export const metadata = {
  title: "1-Month Placement Training Curriculum | College Programs | Urbancode",
  description:
    "Structured, practical and interview-oriented 30-day placement curriculum covering 100 coding problems, 100 aptitude questions and 100 technical questions.",
  alternates: {
    canonical: "https://www.urbancode.in/college-programs/1-month-placement-curriculum",
  },
  openGraph: {
    title: "1-Month Placement Training Curriculum | Urbancode",
    description:
      "A 30-day placement training curriculum with coding, aptitude, technical practice and a final mock placement round.",
    url: "https://www.urbancode.in/college-programs/1-month-placement-curriculum",
    siteName: "Urbancode Edutech",
    type: "website",
  },
};

export default function PlacementCurriculumPage() {
  return <CurriculumClient />;
}
