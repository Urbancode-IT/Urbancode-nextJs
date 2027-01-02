//app/courses/[categorySlug]/[courseSlug]/SingleCoursepage.jsx
'use client';
import React from "react";
import { FaChild, FaUserGraduate, FaChalkboardTeacher, FaGamepad, FaLanguage, FaPuzzlePiece, FaLightbulb, FaCertificate, FaClock, FaBriefcase, FaCheckCircle, FaCalendarAlt, FaSnowflake } from "react-icons/fa";
import { getToolsForCourse } from "@/app/data/courseToolsByTitle";
import coursesData from "../coursesData";
import { findCategoryEntry, findCourseBySlug, getCourseDisplayName, getCoursePath, getCourseRouteByOldSlugs } from "@/lib/courseSlugs";
import './styles.css';
import { newCourseData } from "@/app/data/newCourseData";
import NewInternalCourse from "@/app/components/CourseLayout/NewInternalCourse";
import { getCourseFaqList } from "@/app/data/seoCourseFaqs";
import {
  localizeBranchCourseData,
  localizeBranchCourseText,
} from "@/lib/branchSeo.mjs";

const kidsHighlights = [
  { icon: <FaChild />, label: "Age Group", value: "7 - 14 Years" },
  { icon: <FaUserGraduate />, label: "Coaches", value: "Kid-Friendly Mentors" },
  { icon: <FaChalkboardTeacher />, label: "Class mode", value: "Online/Offline" },
  { icon: <FaGamepad />, label: "Method", value: "Game-Based Learning" },
  { icon: <FaLanguage />, label: "Language", value: "Tamil/English" },
  { icon: <FaPuzzlePiece />, label: "Activities", value: "Fun Puzzles & Games" },
  { icon: <FaLightbulb />, label: "Focus", value: "Creative Thinking" },
  { icon: <FaCertificate />, label: "Certificate", value: "Supercoder Certificate" },
];

const snowflakeHighlights = [
  { icon: <FaClock />, label: "Duration", value: "3–4 Weeks" },
  { icon: <FaChalkboardTeacher />, label: "Training", value: "Hands-on Practical" },
  { icon: <FaUserGraduate />, label: "Mentor", value: "Individual Support" },
  { icon: <FaBriefcase />, label: "Projects", value: "Real-World Use Cases" },
  { icon: <FaSnowflake />, label: "Skills", value: "Industry-Relevant Snowflake" },
  { icon: <FaCertificate />, label: "Learning", value: "Career-Focused" },
];

const adultHighlights = [
  { icon: <FaClock />, label: "Duration", value: "3 Months" },
  { icon: <FaUserGraduate />, label: "Mentor", value: "Industry Experts" },
  { icon: <FaChalkboardTeacher />, label: "Class mode", value: "Online/Offline" },
  { icon: <FaCalendarAlt />, label: "Timing", value: "Weekday/Weekend" },
  { icon: <FaLanguage />, label: "Language", value: "Tamil/English" },
  { icon: <FaCertificate />, label: "Qualification", value: "Freshers/Experienced" },
  { icon: <FaBriefcase />, label: "Internship", value: "1 - 3 months" },
  { icon: <FaCheckCircle />, label: "Placement", value: "Placement Assistance" },
];

const newCourseMapping = {
  "mern-stack": "mern-stack",
  "mean-stack": "mean-stack",
  ".net-angular": "dotnet-angular",
  "data-analytics": "data-analytics",
  "ai-and-ml": "ai-ml",
  "aws-devops": "aws-devops",
  "automation-testing": "automation-testing",
};

export default function SingleCoursepage({
  params,
  course: courseProp = null,
  interviewHref = null,
  branch = null,
  parentCourseHref = null,
}) {
  const { categorySlug, courseSlug } = params;

  // Always prefer the server-provided course snapshot so SSR and client match.
  // Only look up from coursesData when no prop was passed (legacy callers).
  const categoryEntry = findCategoryEntry(coursesData, categorySlug);
  const category = categoryEntry?.[1];
  const course =
    courseProp ??
    (category ? findCourseBySlug(category, courseSlug) : null);

  if (!course) {
    return (
      <div style={{ padding: "100px", textAlign: "center" }}>
        Course not found
      </div>
    );
  }

  const routeInfo = getCourseRouteByOldSlugs(categorySlug, courseSlug);
  const displayCourseTitle = getCourseDisplayName(course.title, categorySlug);

  // Check if this course should use the directly mapped new layout data
  const newCourseKey = newCourseMapping[courseSlug] || routeInfo?.trainingSlug;
  if (newCourseKey && categorySlug !== "kidz-space" && newCourseData[newCourseKey]) {
    const combinedData = {
      ...newCourseData[newCourseKey],
      batches: course.batches || newCourseData[newCourseKey].batches,
      interviewHref,
      seoSlug: routeInfo?.seoSlug,
    };
    return (
      <NewInternalCourse
        data={localizeBranchCourseData(combinedData, branch)}
        branch={branch}
        parentCourseHref={parentCourseHref}
      />
    );
  }

  // Use hero images from new internal course pages and shuffle based on title length
  const heroImages = [
    "/images/courses/z1.webp",
    "/images/courses/z2.webp",
    "/images/courses/z3.webp"
  ];
  const imageIndex = course.title.length % heroImages.length;
  const heroImage = heroImages[imageIndex];

  // Map the old course curriculum format to the new NewInternalCourse format
  const mappedCurriculum = (course.courseContentData || []).map((module, index) => {
    return {
      id: module.id || index + 1,
      title: module.title,
      content: (
        <ul className="mb-0 ps-3">
          {(module.items || []).map((subitem, i) => {
            if (typeof subitem === "string") {
              return <li key={i} className="mb-1 lh-base text-secondary">{subitem}</li>;
            }
            return (
              <li key={i} className="mb-2">
                <strong className="text-dark">{subitem.title}</strong>
                <ul className="mt-1 ps-3">
                  {(subitem.details || []).map((detail, di) => (
                    <li key={di} className="mb-1 text-secondary">{detail}</li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      )
    };
  });

  const baseHeroTitle = course.pageTitle || displayCourseTitle;
  const heroHighlightText = branch
    ? `${baseHeroTitle.replace(/\s+in\s+Chennai(?:,\s*Tamil Nadu)?$/i, "")}${
        /\b(course|training)\b/i.test(baseHeroTitle) ||
        categorySlug === "kidz-space"
          ? ""
          : " Course"
      } in ${branch.fullName}`
    : /in\s+chennai$/i.test(baseHeroTitle)
      ? baseHeroTitle
      : categorySlug === "kidz-space"
        ? `${baseHeroTitle} in Chennai`
        : `${baseHeroTitle} Course in Chennai`;
  const branchTitleLines = branch
    ? localizeBranchCourseData(course.pageTitleLines || null, branch)
    : course.pageTitleLines || null;
  if (
    branch &&
    Array.isArray(branchTitleLines) &&
    !branchTitleLines.some((line) => line.includes(branch.fullName))
  ) {
    const lastLineIndex = branchTitleLines.length - 1;
    branchTitleLines[lastLineIndex] =
      `${branchTitleLines[lastLineIndex]} in ${branch.fullName}`;
  }

  const transformedData = {
    heroData: {
      titleTop: "Advanced training in",
      highlightText: heroHighlightText,
      titleLines: branchTitleLines,
      subtitle: branch
        ? localizeBranchCourseText(
            course.aboutData?.content1 || course.desc,
            branch
          )
        : course.aboutData?.content1 || course.desc,
      marketNote: /snowflake/i.test(course.title || "")
        ? course.aboutData?.content2 || ""
        : "",
      rating: course.rating || 4.5,
      reviewCount: `${course.students || 500}+`,
      totalStars: 5,
      image: course.img || heroImage,
      isLegacyImage: !!course.img,
      brochure: course.curriculumUrls?.[0]
    },
    highlightsData:
      categorySlug === "kidz-space"
        ? kidsHighlights
        : /snowflake/i.test(course.title || "")
          ? snowflakeHighlights
          : adultHighlights.map((h) =>
              h.label === "Duration" ? { ...h, value: course.duration || h.value } : h
            ),
    curriculumData: mappedCurriculum,
    showAllModules: Boolean(course.showAllModules),
    toolsData: course.hideTools ? [] : (course.toolsData !== undefined ? course.toolsData : getToolsForCourse(course.title)),
    faqData: localizeBranchCourseData(
      getCourseFaqList({
        courseSlug,
        categorySlug,
        courseTitle: displayCourseTitle,
        coursePath: routeInfo
          ? `/${routeInfo.seoSlug}`
          : getCoursePath(categorySlug, course.title),
        duration: course.duration,
        modules: (course.courseContentData || [])
          .map((m) => m.title)
          .filter(Boolean),
      }),
      branch
    ),
    locked: course.locked,
    isKidsSpace: categorySlug === "kidz-space",
    batches: course.batches,
    subCourses: course.subCourses,
    interviewHref,
    seoSlug: routeInfo?.seoSlug,
    duration: categorySlug === "kidz-space" ? course.duration : undefined,
  };

  return (
    <NewInternalCourse
      data={transformedData}
      branch={branch}
      parentCourseHref={parentCourseHref}
    />
  );
}