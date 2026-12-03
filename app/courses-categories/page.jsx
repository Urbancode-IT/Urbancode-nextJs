// app/courses-categories/page.jsx

import CourseCategoryPage from "./CourseCategoryPage";

export const metadata = {
  title: "IT Course Categories in Chennai | Full Stack, AI, Testing, Cloud",
  description:
    "Browse Urbancode training domains: Full Stack, AI and Data Science, Data Engineering, Software Testing, Cloud and DevOps, Programming, Automation and more. Classroom in Chennai and Tirunelveli plus online batches.",
  keywords: [
    "IT course categories Chennai",
    "Software training in Chennai",
    "Full stack courses Chennai",
    "AI and data science training",
    "Software testing course categories",
    "Cloud and DevOps courses",
    "Data Engineering courses Chennai",
    "Online IT courses Tamil Nadu",
  ],
  alternates: {
    canonical: "https://www.urbancode.in/courses-categories",
  },
  openGraph: {
    title: "IT Course Categories in Chennai | Urbancode",
    description:
      "Discover Full Stack, AI, Data Engineering, Testing, Cloud, Programming and more. Classroom and online training with placement assistance.",
    url: "https://www.urbancode.in/courses-categories",
    siteName: "Urbancode Edutech",
    images: [
      {
        url: "https://www.urbancode.in/images/home/courses-category-banner.jpg",
        width: 1200,
        height: 630,
        alt: "Urbancode IT course categories in Chennai",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function CoursesCategoriesPage() {
  return <CourseCategoryPage />;
}
