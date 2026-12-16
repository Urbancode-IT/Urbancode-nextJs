import PracticeLibraryClient from "../PracticeLibraryClient";
import { codingLibrary } from "../practiceLibraryData";

export const metadata = {
  title: "100 Coding Problems | College Programs | Urbancode",
  description:
    "Grouped by subtopic and numbered 1–100. Language-independent coding practice for the 1-month placement training curriculum.",
  alternates: {
    canonical: "https://www.urbancode.in/college-programs/1-month-placement-curriculum/coding-problems",
  },
  openGraph: {
    title: "100 Coding Problems | Urbancode",
    description:
      "100 language-independent coding problems grouped by subtopic for placement training.",
    url: "https://www.urbancode.in/college-programs/1-month-placement-curriculum/coding-problems",
    siteName: "Urbancode Edutech",
    type: "website",
  },
};

export default function CodingProblemsPage() {
  return <PracticeLibraryClient page={codingLibrary} />;
}
