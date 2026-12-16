import PracticeLibraryClient from "../PracticeLibraryClient";
import { technicalLibrary } from "../practiceLibraryData";

export const metadata = {
  title: "100 Technical Interview Questions | College Programs | Urbancode",
  description:
    "Grouped by subtopic and numbered 1–100. Practise concise spoken answers for technical interview preparation.",
  alternates: {
    canonical:
      "https://www.urbancode.in/college-programs/1-month-placement-curriculum/technical-interview",
  },
  openGraph: {
    title: "100 Technical Interview Questions | Urbancode",
    description:
      "100 technical interview questions grouped by subtopic for placement preparation.",
    url: "https://www.urbancode.in/college-programs/1-month-placement-curriculum/technical-interview",
    siteName: "Urbancode Edutech",
    type: "website",
  },
};

export default function TechnicalInterviewPage() {
  return <PracticeLibraryClient page={technicalLibrary} />;
}
