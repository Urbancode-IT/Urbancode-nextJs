import { notFound } from "next/navigation";
import Courses from "../courses/[categorySlug]/Courses";
import coursesData from "../courses/[categorySlug]/coursesData";
import SingleCoursepage from "../courses/[categorySlug]/[courseSlug]/SingleCoursepage";
import categoryMetaData from "../courses/categoryMetaData";
import NewInternalCourse from "../components/CourseLayout/NewInternalCourse";
import { newCourseData } from "../data/newCourseData";
import { SITE_URL, DEFAULT_OG_IMAGE } from "@/lib/siteConfig";
import {
  getCourseDuration,
  getCourseOfferingSchema,
} from "@/lib/courseOfferings.mjs";
import {
  getBranchBySlug,
  getBranchCourseRouteByPathSlug,
  getBranchCourseRouteRecords,
  localizeBranchCourseData,
} from "@/lib/branchSeo.mjs";
import {
  getBranchCourseMetadata,
  getBranchCourseStructuredData,
  getCourseDataForBranchRoute,
} from "@/lib/branchCoursePages";
import {
  CATEGORY_SEO_ROUTES,
  COURSE_SEO_ROUTES,
  getCategoryRouteInfo,
  getCourseRouteBySeoSlug,
  findCategoryEntry,
  findCourseBySlug,
} from "@/lib/courseSlugs";

export const dynamicParams = false;

const TRAINING_DESCRIPTIONS = {
  "dotnet-angular":
    "Learn C#, ASP.NET Core Web API, Entity Framework, SQL Server and Angular in Chennai. Live online or classroom training at Velachery, Pallikaranai and Tirunelveli with projects and career support.",
  "automation-testing":
    "Learn Automation Testing in Chennai with Selenium Java, Playwright TypeScript, Postman API testing and CI/CD pipelines. Online and classroom batches with interview prep and job guarantee pathways.",
  "mean-stack":
    "Build full-stack web apps with MongoDB, Express.js, Angular and Node.js at Urbancode in Chennai and Tirunelveli or live online. Hands-on projects, interview prep and career support.",
  "aws-devops":
    "Learn AWS Cloud, Docker, Kubernetes, Jenkins, Terraform and CI/CD pipelines with hands-on labs in Chennai and Tirunelveli or online. Interview preparation and career support included.",
  "data-analytics":
    "Practical Data Analytics training in Chennai covering Advanced Excel, SQL, Power BI, Tableau and Python analysis with live business case studies and career support.",
  "ai-ml":
    "Learn Artificial Intelligence and Machine Learning in Chennai with Python, statistics, Scikit-learn, TensorFlow, PyTorch and NLP projects. Online and classroom options with job guarantee support.",
  "mern-stack":
    "Learn MERN Stack (MongoDB, Express.js, React, Node.js) with live projects and AI developer workflows in Chennai and online with job guarantee support.",
};

export async function generateStaticParams() {
  return [
    ...CATEGORY_SEO_ROUTES.map((cat) => ({ slug: cat.seoSlug })),
    ...COURSE_SEO_ROUTES.map((course) => ({ slug: course.seoSlug })),
    ...getBranchCourseRouteRecords().map((route) => ({
      slug: route.branchSeoSlug,
    })),
  ];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const branchRoute = getBranchCourseRouteByPathSlug(slug);
  if (branchRoute) {
    const branch = getBranchBySlug(branchRoute.branchSlug);
    const courseData = getCourseDataForBranchRoute(branchRoute.course);
    if (!branch || !courseData) {
      return {
        title: "Course not found | Urbancode",
        robots: { index: false, follow: false },
      };
    }

    return getBranchCourseMetadata(
      branchRoute.course,
      courseData,
      branch,
      `${SITE_URL}${branchRoute.path}`
    );
  }

  // 1. Category SEO page
  const catInfo = getCategoryRouteInfo(slug);
  if (catInfo && catInfo.seoSlug === slug) {
    const meta = categoryMetaData[catInfo.oldSlug];
    const title = `${catInfo.displayName} Course in Chennai, Tamil Nadu | Urbancode`;
    const description =
      meta?.description ||
      `Explore ${catInfo.displayName} courses in Chennai at Urbancode Edutech. Hands-on training in Velachery, Pallikaranai, Tirunelveli and live online with project mentoring and career support.`;
    const keywords = [
      ...(meta?.keywords || []),
      `${catInfo.displayName} courses in Chennai`,
      `${catInfo.displayName} training Chennai`,
      "Urbancode Edutech",
      "IT training institute Chennai",
    ];
    const image = meta?.image ? `${SITE_URL}${meta.image}` : DEFAULT_OG_IMAGE;
    const url = `${SITE_URL}/${slug}`;

    return {
      title,
      description,
      keywords,
      alternates: { canonical: url },
      openGraph: {
        title,
        description,
        url,
        siteName: "Urbancode Edutech",
        images: [{ url: image, width: 1200, height: 630, alt: title }],
        locale: "en_IN",
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: [image],
      },
    };
  }

  // 2. Course / Training SEO page
  const courseInfo = getCourseRouteBySeoSlug(slug);
  if (!courseInfo) {
    return {
      title: "Page Not Found | Urbancode",
      description: "The requested course or category could not be found at Urbancode.",
    };
  }

  const categoryEntry = findCategoryEntry(coursesData, courseInfo.oldCategorySlug);
  const categoryData = categoryEntry?.[1] || null;
  const oldCourseSlug = courseInfo.oldCourseSlugs[0];
  const course =
    categoryData && oldCourseSlug ? findCourseBySlug(categoryData, oldCourseSlug) : null;

  const displayName = courseInfo.displayName;
  const catDisplay =
    getCategoryRouteInfo(courseInfo.oldCategorySlug)?.displayName || "IT Training";

  let title = `${displayName} Training in Chennai | Course & Certification | Urbancode`;
  if (courseInfo.oldCategorySlug === "kidz-space") {
    title = `${displayName} in Chennai | Urbancode Kids Coding`;
  } else if (courseInfo.oldCategorySlug === "app-development") {
    title = "React Native App Development Training in Chennai | Urbancode";
  } else if (courseInfo.oldCategorySlug === "software-testing" && oldCourseSlug === "java") {
    title = "Core Java for Software Testing Training in Chennai | Urbancode";
  }

  const trainingDesc = courseInfo.trainingSlug
    ? TRAINING_DESCRIPTIONS[courseInfo.trainingSlug]
    : null;
  const description =
    trainingDesc ||
    course?.shortDesc ||
    `${displayName} training in Chennai at Urbancode Edutech — practical ${catDisplay} curriculum, live projects and career support at Velachery, Pallikaranai, Tirunelveli and live online.`;

  const newCourseEntry = courseInfo.trainingSlug
    ? newCourseData[courseInfo.trainingSlug]
    : null;
  const rawImg = course?.img || newCourseEntry?.heroData?.image;
  const image = rawImg ? `${SITE_URL}${rawImg}` : DEFAULT_OG_IMAGE;
  const url = `${SITE_URL}/${courseInfo.seoSlug}`;

  return {
    title,
    description,
    keywords: [
      `${displayName} training in Chennai`,
      `${displayName} course in Chennai`,
      `${displayName} institute Chennai`,
      `${catDisplay} courses Chennai`,
      "IT training institute Chennai",
      "Urbancode Edutech",
    ],
    openGraph: {
      title,
      description,
      url,
      siteName: "Urbancode Edutech",
      images: [{ url: image, width: 1200, height: 630, alt: `${displayName} Training in Chennai` }],
      type: "article",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    alternates: { canonical: url },
  };
}

export default async function RootSeoCourseOrCategoryPage({ params }) {
  const { slug } = await params;

  const branchRoute = getBranchCourseRouteByPathSlug(slug);
  if (branchRoute) {
    const branch = getBranchBySlug(branchRoute.branchSlug);
    const courseData = getCourseDataForBranchRoute(branchRoute.course);
    if (!branch || !courseData) notFound();

    const schema = getBranchCourseStructuredData(
      branchRoute.course,
      courseData,
      branch,
      `${SITE_URL}${branchRoute.path}`
    );
    const interviewHref = `/interview-questions/${branchRoute.course.seoSlug.replace(
      /-training-in-chennai$/,
      ""
    )}/${branch.slug}`;

    if (branchRoute.routeType === "training") {
      const localizedData = localizeBranchCourseData(
        { ...courseData, interviewHref, seoSlug: branchRoute.course.seoSlug },
        branch
      );
      return (
        <>
          {schema.map((item) => (
            <script
              key={item["@type"]}
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(item).replace(/</g, "\\u003c"),
              }}
            />
          ))}
          <NewInternalCourse
            data={localizedData}
            branch={branch}
            parentCourseHref={`/courses/${branch.slug}`}
          />
        </>
      );
    }

    return (
      <>
        {schema.map((item) => (
          <script
            key={item["@type"]}
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(item).replace(/</g, "\\u003c"),
            }}
          />
        ))}
        <SingleCoursepage
          params={{
            categorySlug: branchRoute.course.oldCategorySlug,
            courseSlug: branchRoute.course.oldCourseSlugs[0],
          }}
          course={courseData}
          interviewHref={interviewHref}
          branch={branch}
          parentCourseHref={`/courses/${branch.slug}`}
        />
      </>
    );
  }

  // 1. Category route
  const catInfo = getCategoryRouteInfo(slug);
  if (catInfo && catInfo.seoSlug === slug) {
    const categoryCourses = findCategoryEntry(coursesData, catInfo.oldSlug)?.[1];
    // Course list (carousel) markup: every course URL listed here carries its
    // own Course markup and is shown on this hub page.
    const courseListItems = categoryCourses
      ? COURSE_SEO_ROUTES.filter(
          (route) =>
            route.oldCategorySlug === catInfo.oldSlug &&
            route.oldCourseSlugs?.[0] &&
            findCourseBySlug(categoryCourses, route.oldCourseSlugs[0])
        )
      : [];
    const courseListSchema =
      courseListItems.length > 0
        ? {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: `${catInfo.displayName} courses at Urbancode`,
            itemListElement: courseListItems.map((route, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: `${SITE_URL}/${route.seoSlug}`,
            })),
          }
        : null;
    return (
      <>
        {courseListSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(courseListSchema).replace(/</g, "\\u003c"),
            }}
          />
        )}
        <Courses categorySlug={catInfo.oldSlug} />
      </>
    );
  }

  // 2. Course route
  const courseInfo = getCourseRouteBySeoSlug(slug);
  if (!courseInfo) {
    notFound();
  }

  const courseUrl = `${SITE_URL}/${courseInfo.seoSlug}`;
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
      name: `${courseInfo.displayName} Training in Chennai`,
      description:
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
        name: `${courseInfo.displayName} Training in Chennai`,
        description:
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
