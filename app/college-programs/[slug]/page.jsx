import { notFound } from "next/navigation";
import ProgramDetailClient from "./ProgramDetailClient";
import {
  getProgramBySlug,
  getProgramDetail,
  programSlugs,
} from "../data";
import { fitDescription, fitTitle } from "@/lib/seoText.mjs";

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
  const description = fitDescription(detail.seoDescription || detail.subtitle);

  return {
    title: fitTitle([
      `${detail.title} | College Programs | Urbancode`,
      `${detail.title} | Urbancode College Programs`,
      `${detail.title} | Urbancode`,
    ]),
    description,
    keywords: detail.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${detail.title} | Urbancode College Programs`,
      description,
      url,
      siteName: "Urbancode Edutech",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${detail.title} | Urbancode College Programs`,
      description,
    },
  };
}

function programSchema(detail, slug) {
  const url = `https://www.urbancode.in/college-programs/${slug}`;
  const modules = detail.modules || [];
  const duration = detail.stats?.find((stat) => stat.label === "Duration")?.value || "";
  const dayMatch = duration.match(/^(\d+)\s*days?$/i);
  const hourMatch = duration.match(/^(\d+)\s*hours?$/i);
  const timeRequired = dayMatch
    ? `P${dayMatch[1]}D`
    : hourMatch
      ? `PT${hourMatch[1]}H`
      : undefined;

  const graph = [
    {
      "@type": "Course",
      name: detail.title,
      description: detail.seoDescription || detail.subtitle,
      url,
      provider: {
        "@type": "Organization",
        name: "Urbancode Edutech Solutions Pvt. Ltd.",
        url: "https://www.urbancode.in",
      },
      educationalLevel: "Beginner",
      ...(timeRequired ? { timeRequired } : {}),
      teaches: modules.map((mod) => mod.title),
      hasPart: modules.map((mod) => ({
        "@type": "Course",
        name: mod.title,
        description: mod.days
          ? mod.days.map((day) => `${day.label}: ${day.title}. ${day.summary}`).join(" ")
          : mod.subtitle || (mod.points || []).join(" "),
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "College Programs",
          item: "https://www.urbancode.in/college-programs",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: detail.breadcrumbLabel || detail.title,
          item: url,
        },
      ],
    },
  ];

  if (detail.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: detail.faqs.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export default async function CollegeProgramDetailPage({ params }) {
  const { slug } = await params;
  const detail = getProgramDetail(slug);
  const program = getProgramBySlug(slug);

  if (!detail || !program) {
    notFound();
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(programSchema(detail, slug)) }}
      />
      <ProgramDetailClient detail={detail} program={program} />
    </>
  );
}
