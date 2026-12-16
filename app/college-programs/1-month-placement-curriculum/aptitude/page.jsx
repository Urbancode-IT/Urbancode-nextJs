import PracticeLibraryClient from "../PracticeLibraryClient";
import { aptitudeLibrary } from "../practiceLibraryData";

export const metadata = {
  title: "100 Aptitude Questions | College Programs | Urbancode",
  description:
    "Grouped by subtopic and numbered 1–100. Timed, placement-style aptitude practice for the 1-month placement training curriculum.",
  alternates: {
    canonical: "https://www.urbancode.in/college-programs/1-month-placement-curriculum/aptitude",
  },
  openGraph: {
    title: "100 Aptitude Questions | Urbancode",
    description:
      "100 placement-oriented aptitude questions grouped by subtopic for campus preparation.",
    url: "https://www.urbancode.in/college-programs/1-month-placement-curriculum/aptitude",
    siteName: "Urbancode Edutech",
    type: "website",
  },
};

export default function AptitudeQuestionsPage() {
  return <PracticeLibraryClient page={aptitudeLibrary} />;
}
