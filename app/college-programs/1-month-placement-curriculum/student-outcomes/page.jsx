import StudentOutcomesClient from "../StudentOutcomesClient";

export const metadata = {
  title: "Student Outcomes & Completion Criteria | College Programs | Urbancode",
  description:
    "Placement-ready completion criteria and the Concept to Improve model for the 1-month placement training curriculum.",
  alternates: {
    canonical:
      "https://www.urbancode.in/college-programs/1-month-placement-curriculum/student-outcomes",
  },
  openGraph: {
    title: "Student Outcomes & Completion Criteria | Urbancode",
    description:
      "Six completion criteria and the placement-ready model for the 1-month placement training curriculum.",
    url: "https://www.urbancode.in/college-programs/1-month-placement-curriculum/student-outcomes",
    siteName: "Urbancode Edutech",
    type: "website",
  },
};

export default function StudentOutcomesPage() {
  return <StudentOutcomesClient />;
}
