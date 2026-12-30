import {
  LocalizedCoursePage,
  getLocalizedCourseMetadata,
  getLocalizedCourseParams,
} from "@/app/components/common/LocalizedPage";

export const dynamicParams = false;

export const generateStaticParams = () => getLocalizedCourseParams("ta");

export async function generateMetadata({ params }) {
  return getLocalizedCourseMetadata("ta", (await params).slug);
}

export default async function Page({ params }) {
  return <LocalizedCoursePage locale="ta" slug={(await params).slug} />;
}
