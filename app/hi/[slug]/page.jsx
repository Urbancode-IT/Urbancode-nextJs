import {
  LocalizedCoursePage,
  getLocalizedCourseMetadata,
  getLocalizedCourseParams,
} from "@/app/components/common/LocalizedPage";

export const dynamicParams = false;

export const generateStaticParams = () => getLocalizedCourseParams("hi");

export async function generateMetadata({ params }) {
  return getLocalizedCourseMetadata("hi", (await params).slug);
}

export default async function Page({ params }) {
  return <LocalizedCoursePage locale="hi" slug={(await params).slug} />;
}
