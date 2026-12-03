import { permanentRedirect } from "next/navigation";
import { CATEGORY_SEO_ROUTES, getCategoryPath } from "@/lib/courseSlugs";

export async function generateStaticParams() {
  return CATEGORY_SEO_ROUTES.map((c) => ({ categorySlug: c.oldSlug }));
}

export default async function Page({ params }) {
  const { categorySlug } = await params;
  if (categorySlug === "data-analytics") {
    permanentRedirect("/data-analytics-training-in-chennai");
  }
  permanentRedirect(getCategoryPath(categorySlug));
}
