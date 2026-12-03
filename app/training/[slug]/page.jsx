import { permanentRedirect } from "next/navigation";
import { newCourseData } from "@/app/data/newCourseData";
import { getTrainingPath } from "@/lib/courseSlugs";

export async function generateStaticParams() {
  return Object.keys(newCourseData).map((slug) => ({
    slug: slug,
  }));
}

const CoursePage = async ({ params }) => {
  const { slug } = await params;
  permanentRedirect(getTrainingPath(slug));
};

export default CoursePage;
