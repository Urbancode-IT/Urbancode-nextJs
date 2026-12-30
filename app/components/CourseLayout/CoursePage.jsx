import SingleCoursepage from "@/app/courses/[categorySlug]/[courseSlug]/SingleCoursepage";
import coursesData from "@/app/courses/[categorySlug]/coursesData";
import { newCourseData } from "@/app/data/newCourseData";
import NewInternalCourse from "./NewInternalCourse";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";
import {
  getCourseDuration,
  getCourseOfferingSchema,
} from "@/lib/courseOfferings.mjs";
import { findCategoryEntry, findCourseBySlug } from "@/lib/courseSlugs";
import { localizedPath } from "@/lib/i18n/locales.mjs";

export const TRAINING_DESCRIPTIONS = {
  "dotnet-angular":
    "Learn C#, ASP.NET Core Web API, Entity Framework, SQL Server and Angular in Chennai, in class or live online, with projects and career support.",
  "automation-testing":
    "Automation Testing course in Chennai: Selenium Java, Playwright TypeScript, Postman API testing and CI/CD pipelines, with interview preparation.",
  "mean-stack":
    "MEAN Stack course in Chennai: build full-stack web apps with MongoDB, Express.js, Angular and Node.js. Classroom or live online, with hands-on projects.",
  "aws-devops":
    "AWS DevOps course in Chennai: AWS Cloud, Docker, Kubernetes, Jenkins, Terraform and CI/CD pipelines with hands-on labs and interview preparation.",
  "data-analytics":
    "Data Analytics course in Chennai covering Advanced Excel, SQL, Power BI, Tableau and Python, with live business case studies and career support.",
  "ai-ml":
    "AI and Machine Learning course in Chennai: Python, statistics, Scikit-learn, TensorFlow, PyTorch and NLP projects, in class or live online.",
  "mern-stack":
    "MERN Stack course in Chennai: MongoDB, Express.js, React and Node.js with live projects and AI developer workflows, in class or live online.",
};

/**
 * A course page with its structured data. `translation` ({ name, description })
 * replaces the English text of the structured data on /ta and /hi pages; the
 * visible text comes from the TranslationProvider around this component.
 */
export default function CoursePage({ courseInfo, locale = "en", translation = null }) {
  const courseUrl = `${SITE_URL}${localizedPath(locale, `/${courseInfo.seoSlug}`)}`;
  const interviewHref = `/interview-questions/${courseInfo.seoSlug.replace(/-training-in-chennai$/, "")}`;

  // Training-only routes using newCourseData + NewInternalCourse layout
  if (courseInfo.trainingOnly && courseInfo.trainingSlug && newCourseData[courseInfo.trainingSlug]) {
    const baseData = {
      ...newCourseData[courseInfo.trainingSlug],
      interviewHref,
      seoSlug: courseInfo.seoSlug,
    };
    const courseSchema = {
      "@context": "https://schema.org",
      "@type": "Course",
      name: translation?.name || `${courseInfo.displayName} Training in Chennai`,
      description:
        translation?.description ||
        TRAINING_DESCRIPTIONS[courseInfo.trainingSlug] || baseData.heroData?.subtitle || "",
      provider: {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Urbancode Edutech",
        sameAs: SITE_URL,
      },
      url: courseUrl,
      areaServed: ["Chennai", "Tamil Nadu", "IN"],
      inLanguage: ["en", "ta"],
      ...getCourseOfferingSchema({
        siteUrl: SITE_URL,
        seoSlug: courseInfo.seoSlug,
        url: courseUrl,
        duration: getCourseDuration(baseData),
      }),
    };

    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
        />
        <NewInternalCourse data={baseData} />
      </>
    );
  }

  const categoryEntry = findCategoryEntry(coursesData, courseInfo.oldCategorySlug);
  const category = categoryEntry?.[1] || null;
  const oldCourseSlug = courseInfo.oldCourseSlugs[0];
  const course = category && oldCourseSlug ? findCourseBySlug(category, oldCourseSlug) : null;

  const courseSchema = course
    ? {
        "@context": "https://schema.org",
        "@type": "Course",
        name: translation?.name || `${courseInfo.displayName} Training in Chennai`,
        description:
          translation?.description ||
          course.shortDesc ||
          course.desc ||
          `${courseInfo.displayName} training at Urbancode Edutech Chennai, Tamil Nadu.`,
        provider: {
          "@type": "Organization",
          "@id": `${SITE_URL}/#organization`,
          name: "Urbancode Edutech",
          sameAs: SITE_URL,
        },
        url: courseUrl,
        image: course.img ? `${SITE_URL}${course.img}` : DEFAULT_OG_IMAGE,
        areaServed: ["Chennai", "Tamil Nadu", "IN"],
        inLanguage: ["en", "ta"],
        ...getCourseOfferingSchema({
          siteUrl: SITE_URL,
          seoSlug: courseInfo.seoSlug,
          url: courseUrl,
          duration: getCourseDuration(course),
        }),
      }
    : null;

  return (
    <>
      {courseSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(courseSchema) }}
        />
      )}
      <SingleCoursepage
        params={{
          categorySlug: courseInfo.oldCategorySlug,
          courseSlug: oldCourseSlug,
        }}
        course={course}
        interviewHref={interviewHref}
      />
    </>
  );
}
