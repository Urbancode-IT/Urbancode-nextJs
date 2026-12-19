'use client';
import React, { useState, useEffect, useMemo } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  ListGroup
} from "react-bootstrap";
import { useRouter } from "next/navigation";
import Image from "next/image";
import "./Courses.css";
import coursesData from "./coursesData";
import EnquiryFormModal from "@/app/components/common/EnquiryFormModal.jsx";
import {
  CATEGORY_SEO_ROUTES,
  findCategoryEntry,
  getCategoryDisplayName,
  getCategoryPath,
  getCourseDisplayName,
  getCoursePath,
  slugifyCategoryName,
  slugifyCourseTitle,
} from "@/lib/courseSlugs";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Star, Users, Clock } from "lucide-react";
import { FaPlus, FaMinus, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { getCategoryFaqList } from "@/app/data/seoCourseFaqs";
import FaqRichText, { faqAnswerPlainText } from "@/app/components/common/FaqRichText";
import {
  getBranchAwarePath,
  localizeBranchCourseText,
} from "@/lib/branchSeo.mjs";
// import CourseAssistant from "@/app/components/CourseAssistant/CourseAssistant";

const categoryTools = {
  "Fullstack Development": [
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/angularjs/angularjs-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/express/express-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg',
    'https://upload.wikimedia.org/wikipedia/commons/e/e1/Microsoft_SharePoint.svg'
  ],
  "Software Testing": [
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/selenium/selenium-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/jenkins/jenkins-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg'
  ],
  "Cloud and DevOps": [
    '/images/home/tools/aws.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/azure/azure-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/kubernetes/kubernetes-plain.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/jenkins/jenkins-original.svg',
    'https://www.vectorlogo.zone/logos/terraformio/terraformio-icon.svg'
  ],
  "Programming Languages": [
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/c/c-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/cplusplus/cplusplus-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg'
  ],
  "AI and Data Science": [
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/tensorflow/tensorflow-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/pytorch/pytorch-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/pandas/pandas-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/numpy/numpy-original.svg',
    'https://cdn.svgporn.com/logos/microsoft-power-bi.svg',
    '/images/home/tableau_logo.svg',
  ],
  "UI UX Designing": [
    'https://cdn.svgporn.com/logos/figma.svg',
    'https://cdn.svgporn.com/logos/adobe-xd.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/css3/css3-original.svg'
  ],
  "Data Engineering": [
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/apachespark/apachespark-original.svg',
    '/images/home/tools/aws.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/mysql/mysql-original.svg',
    'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg'
  ],
  "Automation": [
    'https://upload.wikimedia.org/wikipedia/commons/4/4d/Microsoft_Power_Automate.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
    'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg',
  ],
   "Languages":[
    "https://api.iconify.design/lucide:languages.svg",

  // Globe / Global Languages
  "https://api.iconify.design/lucide:globe.svg",

  // Translate
  // Languages (Blue)
  "https://api.iconify.design/lucide:languages.svg?color=%233B82F6",

  // Globe (Green)
  "https://api.iconify.design/lucide:globe.svg?color=%2310B981",

  // Translate (Purple)
  "https://api.iconify.design/tabler:language.svg?color=%238B5CF6",

  // Book / Learning (Orange)
  "https://api.iconify.design/lucide:book-open.svg?color=%23F59E0B",

  // Graduation (Red)
  "https://api.iconify.design/lucide:graduation-cap.svg?color=%23EF4444",

  // Speech (Cyan)
  "https://api.iconify.design/lucide:messages-square.svg?color=%2306B6D4",

  // IELTS Certificate (Emerald)
  "https://api.iconify.design/lucide:badge-check.svg?color=%23059669",

  // Dictionary (Indigo)
  "https://api.iconify.design/lucide:book-text.svg?color=%234F46E5",
   ]
};

const defaultTools = [
  'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg',
  'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg',
  'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg'
];

const categories = CATEGORY_SEO_ROUTES.map((c) => c.key);

const slugify = slugifyCategoryName;
const deslugify = (slug) => {
  const entry = findCategoryEntry(coursesData, slug);
  return entry ? entry[0] : categories[0];
};

function localizeBranchFaqText(value, branch) {
  const localizeText = (text) =>
    String(text || "")
      .replace(
        /Velachery,\s*Pallikaranai(?:\s*\(Chennai\))?\s*,?\s*(?:and|&)\s*Tirunelveli/gi,
        branch.fullName
      )
      .replace(
        /Velachery\s+and\s+Pallikaranai,\s*Chennai,\s*Tirunelveli/gi,
        branch.fullName
      )
      .replace(/\b(?:our\s+)?Chennai\s+(?:branches|campuses)\b/gi, (match) =>
        `${/^our\b/i.test(match) ? "our " : ""}${branch.fullName} branch`
      )
      .replace(/\bChennai\b/gi, branch.fullName);
  const validBranchPaths = new Set([
    `/${branch.slug}`,
    `/courses/${branch.slug}`,
    `/contact-us/${branch.slug}`,
    `/study-abroad/${branch.slug}`,
  ]);

  return String(value || "")
    .split(/(\[[^\]]+\]\([^)]+\))/g)
    .map((segment) => {
      const linkMatch = segment.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (!linkMatch) return localizeText(segment);

      const [, label, href] = linkMatch;
      if (!href.startsWith("/")) return `[${localizeText(label)}](${href})`;

      const branchHref = getBranchAwarePath(href, branch.slug);
      const branchPathname = branchHref.split(/[?#]/, 1)[0];
      const safeBranchHref =
        branchPathname.endsWith(`/${branch.slug}`) &&
        !validBranchPaths.has(branchPathname)
          ? href
          : branchHref;

      return `[${localizeText(label)}](${safeBranchHref})`;
    })
    .join("");
}

export default function Courses({
  categorySlug,
  branch = null,
  branchCourses = [],
}) {
  const [selectedCourse, setSelectedCourse] = useState(null);

  const firstBranchCategory = branchCourses.find((course) => course.categorySlug)
    ?.categorySlug;
  const [activeCategory, setActiveCategory] = useState(() =>
    categorySlug
      ? deslugify(categorySlug)
      : firstBranchCategory
        ? findCategoryEntry(coursesData, firstBranchCategory)?.[0] || categories[0]
        : categories[0]
  );
  
  // Keep a safe slug for routing
  const currentCategorySlug = categorySlug || slugify(activeCategory);
  const faqData = useMemo(() => {
    const categoryFaqs = getCategoryFaqList(currentCategorySlug);
    if (!branch) return categoryFaqs;
    return categoryFaqs.map((faq) => ({
      ...faq,
      question: localizeBranchFaqText(faq.question, branch),
      answer: localizeBranchFaqText(faq.answer, branch),
    }));
  }, [currentCategorySlug, branch]);
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState(null);
  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 4;

  const totalPages = Math.max(1, Math.ceil(faqData.length / itemsPerPage));
  const currentFaqs = faqData.slice(currentPage * itemsPerPage, (currentPage + 1) * itemsPerPage);

  useEffect(() => {
    setCurrentPage(0);
    setOpenIndex(null);
  }, [currentCategorySlug, branch?.slug]);

  const nextSlide = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
    setOpenIndex(null);
  };

  const prevSlide = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
    setOpenIndex(null);
  };

  const isHighlightedByKeyword = (faq) => {
    if (faq.highlight) return true;
    const keywords = [".net", "angular", "mern stack", "next.js", "playwright"];
    const content = (faq.question + " " + faq.answer).toLowerCase();
    return keywords.some(keyword => content.includes(keyword));
  };

  // Autoplay Logic
  useEffect(() => {
    let interval;
    if (openIndex === null) { // Only auto-play if no question is open
      interval = setInterval(() => {
        nextSlide();
      }, 6000); // 6 seconds
    }
    return () => clearInterval(interval);
  }, [openIndex, currentPage, totalPages]);

  useEffect(() => {
    if (categorySlug) {
      setActiveCategory(deslugify(categorySlug));
    } else if (firstBranchCategory) {
      setActiveCategory(
        findCategoryEntry(coursesData, firstBranchCategory)?.[0] || categories[0]
      );
    } else {
      setActiveCategory(categories[0]);
    }
  }, [categorySlug, firstBranchCategory]);

  const activeCategoryData = coursesData[activeCategory] || {};
  
  // Flatten all courses and inject their category key/slug for correct routing during search
  const allCourses = Object.entries(coursesData).flatMap(([categoryName, catData]) => 
    (catData.courses || []).map(course => ({
      ...course,
      parentCategoryName: categoryName,
      parentCategorySlug: slugify(categoryName),
      parentCourseSlug: slugifyCourseTitle(course.title),
    }))
  );

  const isAvailableAtBranch = (course, categoryName) => {
    if (!branch) return true;
    const categoryKey = slugifyCategoryName(categoryName);
    const courseKey = slugifyCourseTitle(course.title);
    const displayName = getCourseDisplayName(course.title, categoryName);
    return branchCourses.some(
      (item) =>
        (item.categorySlug === categoryKey && item.courseSlug === courseKey) ||
        item.displayName === displayName
    );
  };
  const visibleCategories = branch
    ? categories.filter((category) =>
        allCourses.some(
          (course) =>
            course.parentCategoryName === category &&
            isAvailableAtBranch(course, category)
        )
      )
    : categories;
  const locationName = branch?.fullName || "Chennai";

  const normalizedSearch = search.trim().toLowerCase();
  const filteredCourses =
    normalizedSearch === ""
      ? (coursesData[activeCategory]?.courses || []).filter((course) =>
          isAvailableAtBranch(course, activeCategory)
        )
      : allCourses.filter(
        (course) => {
          const disp = getCourseDisplayName(course.title, course.parentCategoryName).toLowerCase();
          const categoryName = getCategoryDisplayName(course.parentCategoryName).toLowerCase();
          return isAvailableAtBranch(course, course.parentCategoryName) &&
            (course.title.toLowerCase().includes(normalizedSearch) ||
              disp.includes(normalizedSearch) ||
              categoryName.includes(normalizedSearch) ||
              course.desc.toLowerCase().includes(normalizedSearch));
        }
      );

  return (
    <div className="wrapper pb-5" style={{ paddingTop: 'var(--site-header-height, 72px)' }}>
      {/* Top hero section — hidden on every course category page
      <div className="container-fluid overall-bg overall-green-bg px-3 px-md-5 course-hero-wrapper">
        <div className="cosmic-stars">
          {isClient && [...Array(40)].map((_, i) => (
            <div
              key={i}
              className="star"
              style={{
                '--left': `${Math.random() * 100}%`,
                '--top': `${Math.random() * 100}%`,
                '--size': `${1 + Math.random() * 2}px`,
                '--delay': `${Math.random() * 5}s`,
                '--duration': `${2 + Math.random() * 3}s`
              }}
            ></div>
          ))}
        </div>

        <Container fluid>
          <Row className="py-5 align-items-center course-hero-row">
            <Col md={7} lg={7} className="my-auto course-hero-text-col">
              <h1 className="main-title">
                {(() => {
                  const title = `${getCategoryDisplayName(activeCategory)} Courses in ${locationName}`;
                  const words = title.split(" ");
                  if (words.length <= 2) {
                    return <span className="text-shine">{title}</span>;
                  }
                  const firstPart = words.slice(0, -2).join(" ");
                  const lastPart = words.slice(-2).join(" ");
                  return (
                    <>
                      {firstPart}{" "}
                      <span className="text-shine">{lastPart}</span>
                    </>
                  );
                })()}
              </h1>
              <p className="course-hero-subtext">
                {branch
                  ? localizeBranchCourseText(activeCategoryData.subDesc, branch)
                  : activeCategoryData.subDesc}
              </p>
            </Col>
            <Col md={5} lg={5} className="course-hero-scene-col">
              <div className="course-interactive-scene">
                <div className="saturn-scene">
                  <div className="saturn-planet">
                    <div className="planet-surface">
                      <Image
                        src="/images/courses-images/uclogo.png"
                        alt="Urbancode logo"
                        fill
                        sizes="80px"
                        className="planet-logo"
                      />
                    </div>
                    <div className="planet-glow"></div>
                  </div>
                  <div className="rings-container">
                    <div className="saturn-ring ring-1">
                      {(categoryTools[activeCategory] || defaultTools).slice(0, 8).map((logo, i, arr) => (
                        <div key={i} className="ring-item" style={{ '--index': i, '--total': arr.length }}>
                          <img src={logo} alt="tool" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </div>
      */}

      {/* Course Section */}
      <div className="container-fluid overall-bg px-3 px-md-5">
        <Container fluid className="min-vh-100 p-3 p-md-4">
          <Row>
            <Col xs={12}>
              <h2 className="text-center course-title mb-2">{getCategoryDisplayName(activeCategory)} Courses in {locationName}</h2>
              <p className="text-center mb-4">
                {branch
                  ? localizeBranchCourseText(activeCategoryData.subHeading, branch)
                  : activeCategoryData.subHeading}
              </p>
            </Col>
          </Row>
          <Row>
            {/* Sidebar */}
            <Col xs={12} md={3} className="mb-4 mb-md-0">
              <h5 className="mb-3 text-start">Categories</h5>
              <ListGroup className="cust-bg rounded p-2 shadow-sm">
                {visibleCategories.map((cat) => (
                  <ListGroup.Item
                    key={cat}
                    action
                    active={activeCategory === cat}
                    onClick={() => {
                      setActiveCategory(cat);
                      if (!branch) router.push(getCategoryPath(cat));
                    }}
                    className="mb-1 border-0 rounded bg-transparent text-start"
                  >
                    {getCategoryDisplayName(cat)}
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Col>

            {/* Main Content */}
            <Col xs={12} md={9}>
              <form className="course-search mb-4" role="search" onSubmit={(event) => event.preventDefault()}>
                <label className="course-search-label" htmlFor="internal-course-search">
                  Search courses or categories
                </label>
                <svg className="course-search-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  <path d="M16.5 16.5L21 21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <input
                  id="internal-course-search"
                  type="search"
                  value={search}
                  placeholder="Search courses or categories"
                  autoComplete="off"
                  onChange={(event) => setSearch(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setSearch("");
                  }}
                />
                {search ? (
                  <button type="button" className="course-search-clear" onClick={() => setSearch("")}>
                    Clear
                  </button>
                ) : null}
              </form>
              {normalizedSearch ? (
                <p className="course-search-count" aria-live="polite">
                  {filteredCourses.length} {filteredCourses.length === 1 ? "course" : "courses"}
                </p>
              ) : null}

              {/* Courses Grid */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Row>
                    {filteredCourses && filteredCourses.length > 0 ? (
                      filteredCourses.map((course, idx) => {
                        const finalCategoryKey = course.parentCategoryName || activeCategory;
                        const displayCourseTitle = getCourseDisplayName(course.title, finalCategoryKey);
                        const branchCourse = branchCourses.find(
                          (item) =>
                            (item.categorySlug === slugifyCategoryName(finalCategoryKey) &&
                              item.courseSlug === slugifyCourseTitle(course.title)) ||
                            item.displayName === displayCourseTitle
                        );
                        const baseCourseTitle = displayCourseTitle.replace(
                          /\s+(?:course|training)?\s*in\s+Chennai(?:,\s*Tamil Nadu)?$/i,
                          ""
                        );
                        const cardHeadingTitle = branch
                          ? `${baseCourseTitle}${finalCategoryKey === "Kidz Space" ? "" : " Course"} in ${locationName}`
                          :
                          /in\s+chennai$/i.test(displayCourseTitle)
                            ? displayCourseTitle
                            : finalCategoryKey === "Kidz Space"
                              ? `${displayCourseTitle} in Chennai`
                              : `${displayCourseTitle} Course in Chennai`;
                        const courseHref =
                          branchCourse?.href || getCoursePath(finalCategoryKey, course.title);

                        return (
                          <Col xs={12} sm={6} lg={6} xl={4} className="mb-4" key={idx}>
                            <Card
                              className="h-100 card rounded-4 p-2 p-sm-3 p-md-3"
                              style={{ cursor: "pointer" }}
                              onClick={() => router.push(courseHref)}
                            >
                              <div
                                className="img-holder rounded-3 position-relative"
                                style={{ height: "200px" }}
                              >
                                {course.isNew && (
                                  <span className="course-new-badge">New</span>
                                )}
                                <Image
                                  src={course.img}
                                  alt={cardHeadingTitle}
                                  fill
                                  className="rounded-3 card-img object-contain"
                                />
                              </div>

                              <Card.Body className="p-0 pt-3">
                                <Card.Title className="card-course-title course-card-title-shine">
                                  <Link
                                    href={courseHref}
                                    className="course-card-title-link"
                                    onClick={(event) => event.stopPropagation()}
                                  >
                                    {cardHeadingTitle}
                                  </Link>
                                </Card.Title>
                                <Card.Text className="text-muted course-desc">
                                  {course.desc}
                                </Card.Text>

                                {/* Tags */}
                                {/* {course.tags && course.tags.length > 0 && (
                                  <div className="course-tags-row">
                                    {course.tags.map((tag, ti) => (
                                      <span key={ti} className="course-tag-pill">{tag}</span>
                                    ))}
                                  </div>
                                )} */}

                                <div className="d-flex flex-wrap justify-content-between align-items-center mt-3 mb-2 gap-2">
                                  <div className="course-rating-pill">
                                    <Star size={14} fill="#FFD700" color="#FFD700" />
                                    <span>{course.rating}</span>
                                  </div>
                                  <div className="course-students-pill">
                                    <Users size={14} />
                                    <span>{course.students}</span>
                                  </div>
                                </div>

                                <div className="d-flex flex-wrap justify-content-between align-items-center mt-2 gap-2">
                                  <div className="course-duration-pill">
                                    <Clock size={14} />
                                    <span>{course.duration}</span>
                                  </div>
                                  <Button
                                    variant="dark"
                                    size="sm"
                                    className="enroll-btn fs-11"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setSelectedCourse(course);
                                    }}
                                  >
                                    Enroll now
                                  </Button>
                                </div>
                              </Card.Body>
                            </Card>
                          </Col>
                        );
                      })
                    ) : (
                      <p className="course-search-empty">
                        {normalizedSearch
                          ? `No courses or categories match “${search.trim()}”.`
                          : "No courses found."}
                      </p>
                    )}
                  </Row>
                </motion.div>
              </AnimatePresence>

              {/* Modal OUTSIDE the loop */}
              {selectedCourse && (
                <EnquiryFormModal
                  isOpen={!!selectedCourse}
                  onClose={() => setSelectedCourse(null)}
                  courseName={selectedCourse.title}
                  useCourseEnquiryApi={true}
                  leadPlace="Course category page — Enroll now"
                  thankYouUrl={
                    branch ? `/thankyou/${branch.slug}` : "/thankyou"
                  }
                />
              )}
            </Col>
          </Row>
        </Container>
      </div>

      {/* FAQ Section */}
      <motion.div 
          className="container-fluid overall-bg px-3 px-md-5 py-5 faq-section"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false }}
          transition={{ duration: 0.8 }}
      >
          <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                      "@context": "https://schema.org",
                      "@type": "FAQPage",
                      "mainEntity": faqData.map(faq => ({
                          "@type": "Question",
                          "name": faq.question,
                          "acceptedAnswer": {
                              "@type": "Answer",
                              "text": faqAnswerPlainText(faq.answer)
                          }
                      }))
                  })
              }}
          />
          <div className="text-center mb-5">
              <h2 className="section-main-title text-shine">Let's get you more info</h2>
          </div>
          <Container fluid className="p-0">
              <Row className="align-items-start g-4">
                  {/* Left Section */}
                  <Col lg={4} md={12} className="order-2 order-lg-1">
                      <div className="faq-left text-center text-lg-start">
                          <h4 className="faq-title fw-bold d-none d-md-block">Frequently <br /> Asked Questions</h4>
                          <div className="faq-contact-box mt-5 p-4 rounded-4 shadow-sm">
                              <h5 className="fw-semibold">Have a Question?</h5>
                              <p className="text-muted small mb-3">
                                  Send us an email and we’ll get back to you as soon as possible!
                              </p>
                              <button className="faq-mail-btn px-4 py-2 rounded-3">
                                  <a href="mailto:admin@urbancode.in">Send mail</a>
                              </button>
                          </div>
                      </div>
                  </Col>

                  {/* Right Section */}
                  <Col lg={8} md={12} className="order-1 order-lg-2">
                      <div className="faq-accordion-wrapper">
                          <AnimatePresence mode="wait">
                              <motion.div
                                  key={currentPage}
                                  initial={{ opacity: 0, x: 20 }}
                                  animate={{ opacity: 1, x: 0 }}
                                  exit={{ opacity: 0, x: -20 }}
                                  transition={{ duration: 0.3 }}
                                  className="faq-page-content"
                              >
                                  {currentFaqs.map((faq, index) => (
                                      <div key={index} className={`faq-item mb-3 ${isHighlightedByKeyword(faq) ? 'highlighted-faq' : ''}`}>
                                          <button
                                              className={`faq-question ${openIndex === index ? 'active' : ''}`}
                                              onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                          >
                                              <span>{faq.question}</span>
                                              {openIndex === index ? <FaMinus /> : <FaPlus />}
                                          </button>
                                          <div
                                              className="faq-answer"
                                              style={{
                                                  maxHeight: openIndex === index ? '400px' : '0px',
                                              }}
                                          >
                                              <FaqRichText text={faq.answer} />
                                          </div>
                                      </div>
                                  ))}
                              </motion.div>
                          </AnimatePresence>
                      </div>

                      {/* Pagination Controls */}
                      <div className="faq-pagination mt-4 d-flex align-items-center justify-content-center gap-4">
                          <button className="faq-nav-btn" onClick={prevSlide} aria-label="Previous Slide">
                              <FaChevronLeft size={14} />
                          </button>
                          <div className="faq-dots">
                              {[...Array(totalPages)].map((_, i) => (
                                  <span
                                      key={i}
                                      className={`faq-dot ${currentPage === i ? 'active' : ''}`}
                                      onClick={() => {
                                          setCurrentPage(i);
                                          setOpenIndex(null);
                                      }}
                                  ></span>
                              ))}
                          </div>
                          <button className="faq-nav-btn" onClick={nextSlide} aria-label="Next Slide">
                              <FaChevronRight size={14} />
                          </button>
                      </div>
                  </Col>
              </Row>
          </Container>
      </motion.div>
      {/* <CourseAssistant courseName={activeCategory} /> */}
    </div>
  );
}
