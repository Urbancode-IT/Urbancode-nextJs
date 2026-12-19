import { notFound } from "next/navigation";
import ProgramDetailClient from "./ProgramDetailClient";
import {
  getProgramBySlug,
  getProgramDetail,
  programSlugs,
} from "../data";
import { fitTitle } from "@/lib/seoText.mjs";

export function generateStaticParams() {
  return programSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const detail = getProgramDetail(slug);
  if (!detail) {
    return { title: "College Program | Urbancode" };
  }

  const url = `https://www.urbancode.in/college-programs/${slug}`;

  return {
    title: fitTitle([
      `${detail.title} | College Programs | Urbancode`,
      `${detail.title} | Urbancode College Programs`,
      `${detail.title} | Urbancode`,
    ]),
    description: detail.seoDescription || detail.subtitle,
    alternates: { canonical: url },
    openGraph: {
      title: `${detail.title} | Urbancode College Programs`,
      description: detail.promo?.line1 || detail.subtitle,
      url,
      siteName: "Urbancode Edutech",
      type: "website",
    },
  };
}

export default async function CollegeProgramDetailPage({ params }) {
  const { slug } = await params;
  const detail = getProgramDetail(slug);
  const program = getProgramBySlug(slug);

  if (!detail || !program) {
    notFound();
  }

  return <ProgramDetailClient detail={detail} program={program} />;
}
