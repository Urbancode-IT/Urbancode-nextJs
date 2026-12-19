import { notFound } from "next/navigation";
import {
  ALL_INTERVIEW_ENTRIES,
  getInterviewEntryBySlug,
} from "@/app/data/interviewQuestions";
import InterviewDetailClient from "../InterviewDetailClient";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";
import { fitDescription, fitTitle } from "@/lib/seoText.mjs";

export const dynamicParams = false;

export async function generateStaticParams() {
  return ALL_INTERVIEW_ENTRIES.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const entry = getInterviewEntryBySlug(slug);

  if (!entry) {
    return {
      title: "Interview Questions | Urbancode Edutech",
      description: "Explore practical course interview questions at Urbancode Edutech.",
    };
  }

  const url = `${SITE_URL}${entry.href}`;
  const title = fitTitle([
    `${entry.title} Interview Questions & Answers | Urbancode`,
    `${entry.title} Interview Questions & Answers`,
    `${entry.title} Interview Questions | Urbancode`,
    `${entry.title} Interview Questions`,
  ]);
  const description = fitDescription(
    `${entry.questions.length} scenario-based ${entry.title} interview questions with detailed, practical answers. Prepare for real interviews with Urbancode, Chennai.`
  );

  return {
    title,
    description,
    keywords: [
      `${entry.title} interview questions`,
      `${entry.title} tricky interview questions`,
      `${entry.title} interview preparation Chennai`,
      `${entry.title} mock interview practice`,
      "Urbancode Edutech",
    ],
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "Urbancode Edutech",
      images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: title }],
      locale: "en_IN",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

function cleanPlainAnswer(text = "") {
  return String(text || "").replace(/`([^`]+)`/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");
}

export default async function CourseInterviewQuestionsPage({ params }) {
  const { slug } = await params;
  const entry = getInterviewEntryBySlug(slug);

  if (!entry) {
    notFound();
  }

  const sameCat = ALL_INTERVIEW_ENTRIES.filter(
    (item) => item.slug !== entry.slug && item.categoryPath === entry.categoryPath
  );
  const others = ALL_INTERVIEW_ENTRIES.filter(
    (item) => item.slug !== entry.slug && item.categoryPath !== entry.categoryPath
  );
  const related = [...sameCat, ...others].slice(0, 6);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: entry.questions.map((item) => ({
      "@type": "Question",
      name: cleanPlainAnswer(item.q),
      acceptedAnswer: {
        "@type": "Answer",
        text: cleanPlainAnswer(item.a),
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <InterviewDetailClient entry={entry} related={related} />
    </>
  );
}
