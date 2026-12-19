'use client';
import React, { useMemo, useState } from 'react';
import Image from "next/image";
import Link from "next/link";
import { CATEGORY_SEO_ROUTES, COURSE_SEO_ROUTES } from "@/lib/seoRoutesData.mjs";
import "./CoursesCategoryPage.css";

import expertImg from "@/public/images/courses-images/courses-hero.jpg";

import programmingImg from "@/public/images/courses-images/programming-languages-course.jpg";
import webDevImg from "@/public/images/courses-images/web-dev-course.jpg";
import uiuxImg from "@/public/images/courses-images/ui-ux-course.webp";
import cloudImg from "@/public/images/courses-images/devops-course.webp";
import dataAnalysisImg from "@/public/images/courses-images/data-analytics-course.jpg";
import dataScienceImg from "@/public/images/courses-images/datascience.webp";
import databaseImg from "@/public/images/courses-images/db-course.jpg";
import dataengineeringImg from "@/public/images/courses-images/data-engineering-course.webp";

import dataVisualImg from "@/public/images/courses-images/data-visualization-course.webp";
import softwareTestingImg from "@/public/images/courses-images/software-testing-course.webp";
import cyberSecurityImg from "@/public/images/courses-images/cyber-course.webp";
import seoImg from "@/public/images/courses-images/cc1.jpg";
import medicalCodingImg from "@/public/images/courses-images/medical.webp";
import languagesImg from "@/public/images/courses-images/languages.webp";
import englishImg from "@/public/images/courses-images/english.webp";
import crmImg from "@/public/images/courses-images/crm-course.webp";
import appDevImg from "@/public/images/courses-images/app.webp";
const automationImg = "/images/courses-images/automation.jpg";

/** Deterministic pseudo-random (0..1) so SSR and client match — avoids hydration errors. */
function starRand(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const COSMIC_STARS = Array.from({ length: 60 }, (_, i) => {
  const a = i + 1;
  return {
    left: `${starRand(a) * 100}%`,
    top: `${starRand(a + 17) * 100}%`,
    size: `${starRand(a + 31) * 3}px`,
    delay: `${starRand(a + 47) * 5}s`,
    duration: `${3 + starRand(a + 61) * 4}s`,
  };
});

const toolLogos = [
  { name: 'Angular', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/angularjs/angularjs-original.svg', desc: 'Master Angular to build industry-ready single-page applications. Our curriculum focuses on TypeScript, RxJS, and high-performance front-end architecture.', link: '/angular-training-in-chennai' },
  { name: 'GitHub', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg', desc: 'Global standard for version control. Learn Git workflows, pull requests, and CI/CD integration to succeed in modern collaborative coding environments.', link: '/software-testing-course-in-chennai' },
  { name: 'React', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/react/react-original.svg', desc: 'React is the most popular library for modern web interfaces. Learn hooks, state management, and component-driven design in our expert-led modules.', link: '/reactjs-training-in-chennai' },
  { name: 'Python', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg', desc: 'The preferred language for Data Science and AI. Learn Python fundamentals to advanced automation and machine learning with Urbancode in Chennai and online.', link: '/core-python-training-in-chennai' },
  { name: 'MongoDB', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/mongodb/mongodb-original.svg', desc: 'Master NoSQL with MongoDB. Gain expertise in document-based databases, indexing, and aggregation for scalable, data-intensive modern applications.', link: '/mongodb-database-training-in-chennai' },
  { name: 'Terraform', logo: 'https://www.vectorlogo.zone/logos/terraformio/terraformio-icon.svg', desc: 'Infrastructure as Code (IaC) with Terraform. Learn to automate cloud infrastructure across AWS and Azure for faster and safer deployments.', link: '/terraform-training-in-chennai' },
  { name: 'Kubernetes', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/kubernetes/kubernetes-plain.svg', desc: 'Orchestrate containers like a pro. Master Kubernetes (K8s) for scaling, managing, and automating containerized applications in production.', link: '/kubernetes-training-in-chennai' },
  { name: 'AWS', logo: '/images/home/tools/aws.svg', desc: 'Get certified in AWS Cloud. Learn EC2, S3, Lambda, and cloud security from industry experts to lead cloud transformation projects.', link: '/aws-training-in-chennai' },
  { name: 'Azure', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/azure/azure-original.svg', desc: 'Scale with Microsoft Azure. Our training covers cloud solutions architecture, virtual machines, and cloud-native application development.', link: '/microsoft-azure-training-in-chennai' },
  { name: 'Jenkins', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/jenkins/jenkins-original.svg', desc: 'Automate your life with Jenkins. Master CI/CD pipelines, build automation, and DevOps integration to speed up software delivery cycles.', link: '/jenkins-training-in-chennai' },
  { name: 'Docker', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/docker/docker-original.svg', desc: 'Containerization simplified with Docker. Learn to package, ship, and run any application as a portable container for consistent development.', link: '/devops-training-in-chennai' },
  { name: 'Node.js', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/nodejs/nodejs-original.svg', desc: 'High-speed backend development with Node.js. Master asynchronous programming, Express, and REST APIs for scalable real-time web applications.', link: '/mern-stack-training-in-chennai' },
  { name: 'TensorFlow', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/tensorflow/tensorflow-original.svg', desc: 'Build brain-like models with TensorFlow. Dive into Deep Learning, Neural Networks, and AI-driven automation using powerful frameworks.', link: '/ai-and-machine-learning-training-in-chennai' },
  { name: 'PyTorch', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/pytorch/pytorch-original.svg', desc: 'Flexible Deep Learning with PyTorch. Master computer vision, natural language processing (NLP), and sophisticated AI model development.', link: '/ai-and-machine-learning-training-in-chennai' },
  { name: 'Java', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/java/java-original.svg', desc: 'Robust enterprise development starts here. Master Java Collections, Multi-threading, and Spring Boot to build large-scale secure software systems.', link: '/core-java-training-in-chennai' },
  { name: 'Generative AI', logo: 'https://cdn.svgporn.com/logos/openai-icon.svg', desc: 'Join the AI revolution. Learn Generative AI, Large Language Models (LLMs), and Prompt Engineering to stay ahead in the age of Automation.', link: '/generative-ai-training-in-chennai' },
  { name: 'Power BI', logo: 'https://cdn.svgporn.com/logos/microsoft-power-bi.svg', desc: 'Visualize data effectively with Power BI. Learn to create professional business intelligence reports and interactive dashboards for data-driven decisions.', link: '/power-bi-training-in-chennai' },
  { name: 'Spark', logo: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/apachespark/apachespark-original.svg', desc: 'Process Big Data at lightning speed. Master Spark for large-scale data processing, streaming, and SQL analytics in modern data environments.', link: '/data-engineering-with-microsoft-azure-training-in-chennai' },
  { name: 'Power Automate', logo: '/images/home/tools/power-automate.svg', desc: 'Transform business processes with intelligent automation. Master Microsoft Power Automate to build scalable workflows and integrate AI efficiently.', link: '/microsoft-power-automate-training-in-chennai' },
  { name: 'SharePoint', logo: '/images/home/tools/sharepoint.svg', desc: 'Master SharePoint for advanced document management and collaboration. Learn to build modern intranets and integrate with Power Platform.', link: '/microsoft-sharepoint-training-in-chennai' },
  { name: 'Teams', logo: '/images/home/tools/ms-teams.svg', desc: 'Collaborate like a pro. Learn to integrate Microsoft Teams with Power Automate and SharePoint for seamless business workflows.', link: '/microsoft-power-platform-automation-course-in-chennai' },
  { name: 'Power Platform', logo: '/images/home/tools/microsoft.svg', desc: 'Master the entire Power Platform suite including Power Apps, Power BI, and Power Automate to build end-to-end business solutions.', link: '/microsoft-power-platform-automation-course-in-chennai' }
];

const courses = [
  {
    title: "Full Stack Development",
    desc: "Master web engineering with Full Stack training in Chennai. Learn HTML, CSS, JavaScript, React and Node.js through live projects with placement support.",
    img: webDevImg,
    link: "/full-stack-development-course-in-chennai",
    badge: "12 Courses",
  },
  {
    title: "Software Testing",
    desc: "Build your QA engineering foundation with manual testing, Selenium and Playwright automation, API testing, and CI/CD workflows.",
    img: softwareTestingImg,
    link: "/software-testing-course-in-chennai",
    badge: "4 Courses",
  },
  {
    title: "Cloud Computing & DevOps",
    desc: "Develop Cloud Computing and DevOps skills across AWS, Azure, Google Cloud, Docker, Kubernetes, Jenkins, MuleSoft and Terraform.",
    img: cloudImg,
    link: "/cloud-computing-and-devops-course-in-chennai",
    badge: "9 Courses",
  },
  {
    title: "Programming Languages",
    desc: "Build a strong coding foundation across C, C++, Java, Python, DSA, HTML/CSS, and SAP ABAP through hands-on logic building.",
    img: programmingImg,
    link: "/programming-languages-course-in-chennai",
    badge: "8 Courses",
  },
  {
    title: "UI/UX Designing",
    desc: "Design intuitive digital interfaces with Figma, Photoshop, Graphic Design, and Canva through wireframing, research, and prototyping.",
    img: uiuxImg,
    link: "/ui-ux-designing-course-in-chennai",
    badge: "4 Courses",
  },
  {
    title: "AI & Data Science",
    desc: "Learn Python, Data Analytics, Power BI, Tableau, AI & Machine Learning, and Generative AI to analyse data and build AI-powered solutions.",
    img: dataScienceImg,
    link: "/ai-and-data-science-course-in-chennai",
    badge: "9 Courses",
  },
  {
    title: "Data Engineering",
    desc: "Architect scalable data pipelines with Snowflake, Azure Data Factory, Synapse, Spark, PySpark, Databricks, and Google Cloud.",
    img: dataengineeringImg,
    link: "/data-engineering-course-in-chennai",
    badge: "3 Courses",
  },
  {
    title: "Database Management",
    desc: "Learn database design, querying, and optimization across MongoDB, Microsoft SQL Server, MySQL, and PostgreSQL.",
    img: databaseImg,
    link: "/database-management-course-in-chennai",
    badge: "4 Courses",
  },
  {
    title: "Networking & Cybersecurity",
    desc: "Build networking and defensive security skills covering CCNA routing and switching, cybersecurity principles, and ethical hacking.",
    img: cyberSecurityImg,
    link: "/networking-and-cybersecurity-course-in-chennai",
    badge: "3 Courses",
  },
  {
    title: "Digital Marketing",
    desc: "Master SEO, Social Media Marketing, LinkedIn branding, and Meta advertising campaigns for measurable digital growth.",
    img: seoImg,
    link: "/digital-marketing-course-in-chennai",
    badge: "4 Courses",
  },
  {
    title: "Healthcare & Medical Coding",
    desc: "Prepare for clinical documentation, ICD-10-CM, CPT coding, HCPCS Level II and medical billing revenue cycle careers.",
    img: medicalCodingImg,
    link: "/healthcare-and-medical-coding-course-in-chennai",
    badge: "2 Courses",
  },
  {
    title: "Salesforce & CRM",
    desc: "Learn Salesforce administration and Apex/LWC development to manage customer workflows and enterprise CRM systems.",
    img: crmImg,
    link: "/salesforce-and-crm-course-in-chennai",
    badge: "2 Courses",
  },
  {
    title: "Microsoft Power Platform & Automation",
    desc: "Automate business approvals, notifications, and Microsoft 365 workflows using Microsoft Power Automate.",
    img: automationImg,
    link: "/microsoft-power-platform-automation-course-in-chennai",
    badge: "1 Course",
  },
  {
    title: "Mobile App Development",
    desc: "Build cross-platform iOS and Android mobile applications using React Native components, navigation and REST APIs.",
    img: appDevImg,
    link: "/mobile-app-development-course-in-chennai",
    badge: "1 Course",
  },
  {
    title: "Spoken English & Foreign Languages",
    desc: "Build strong workplace communication skills, Spoken English fluency, Corporate Communication and IELTS General Training.",
    img: languagesImg,
    link: "/english-and-foreign-languages-course-in-chennai",
    badge: "4 Courses",
  },
];

const categoryNameBySlug = Object.fromEntries(
  CATEGORY_SEO_ROUTES.map((category) => [category.oldSlug, category.displayName])
);

const searchableCourses = COURSE_SEO_ROUTES.map((course) => ({
  name: course.displayName,
  category: categoryNameBySlug[course.oldCategorySlug] || "Course",
  href: `/${course.seoSlug}`,
}));

function matchesQuery(query, ...fields) {
  return fields.some((field) => String(field || "").toLowerCase().includes(query));
}

const CourseCategoryPage = () => {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();

  const categoryResults = useMemo(() => {
    if (!normalizedQuery) return courses;
    return courses.filter((course) =>
      matchesQuery(normalizedQuery, course.title, course.desc)
    );
  }, [normalizedQuery]);

  const courseResults = useMemo(() => {
    if (!normalizedQuery) return [];
    return searchableCourses.filter((course) =>
      matchesQuery(normalizedQuery, course.name, course.category)
    );
  }, [normalizedQuery]);

  const isSearching = normalizedQuery.length > 0;

  return (
    <div className="courses-wrapper1 ">
      {/* Expert-Led Courses Section
      <section className="expert-section">
        <div className="expert-container">
          <div className="expert-text">
            <h1>
              Choose your IT domain with <br />
              <span className="text-success text-shine">Expert-Led Courses</span>
            </h1>
            
            {selectedTool ? (
              <div className="tool-info-card shadow-sm">
                <h3 className="text-success mb-2 d-flex align-items-center gap-2">
                  <img src={selectedTool.logo} alt={selectedTool.name} width="24" height="24" />
                  {selectedTool.name}
                </h3>
                <p className="tool-seo-desc">{selectedTool.desc}</p>
                <button className="btn btn-sm btn-outline-success mt-1" onClick={() => window.location.href = selectedTool.link}>View Course</button>
              </div>
            ) : (
              <p>
                Choose an IT domain at Urbancode: Full Stack, AI and Data Science, Data Engineering, Software Testing, Cloud and DevOps, Programming, Automation and more. Online and classroom options with Tamil/English mentoring where available, campuses in Velachery, Pallikaranai and Tirunelveli, plus placement assistance.
              </p>
            )}
          </div>
          <div className="expert-interactive">
             <div className="saturn-scene">
                <div className="saturn-planet" onClick={() => setSelectedTool(null)}>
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
                      {toolLogos.slice(0, 8).map((tool, i) => (
                        <div key={i} className={`ring-item ${selectedTool?.name === tool.name ? 'active' : ''}`} style={{ '--index': i, '--total': 8 }} onClick={() => setSelectedTool(tool)}>
                           <img src={tool.logo} alt={tool.name} title={tool.name} />
                        </div>
                      ))}
                   </div>
                   
                   <div className="saturn-ring ring-2">
                      {toolLogos.slice(8, 18).map((tool, i) => (
                        <div key={i} className={`ring-item ${selectedTool?.name === tool.name ? 'active' : ''}`} style={{ '--index': i, '--total': 10 }} onClick={() => setSelectedTool(tool)}>
                           <img src={tool.logo} alt={tool.name} title={tool.name} />
                        </div>
                      ))}
                   </div>
                </div>

                <div className="cosmic-stars">
                  {COSMIC_STARS.map((star, i) => (
                    <div
                      key={i}
                      className="star"
                      style={{
                        "--left": star.left,
                        "--top": star.top,
                        "--size": star.size,
                        "--delay": star.delay,
                        "--duration": star.duration,
                      }}
                    />
                  ))}
                </div>
             </div>
          </div>
        </div>
      </section>
      */}

      {/* Courses Header */}
      <div className="courses-header text-center">
        <h1 className="courses-title">Course <span className="text-shine">Categories</span></h1>
        <p className="courses-subtitle">
          Explore our comprehensive IT training courses. Master the industry-relevant software skills that drive today's digital world and securely launch your tech career with Urbancode.
        </p>
        <form className="course-search" role="search" onSubmit={(event) => event.preventDefault()}>
          <label className="course-search-label" htmlFor="course-category-search">
            Search courses or categories
          </label>
          <svg className="course-search-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M16.5 16.5L21 21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <input
            id="course-category-search"
            type="search"
            value={query}
            placeholder="Search courses or categories"
            autoComplete="off"
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setQuery("");
            }}
          />
          {query ? (
            <button type="button" className="course-search-clear" onClick={() => setQuery("")}>
              Clear
            </button>
          ) : null}
        </form>
        {isSearching ? (
          <p className="course-search-count" aria-live="polite">
            {categoryResults.length} {categoryResults.length === 1 ? "category" : "categories"}
            {" · "}
            {courseResults.length} {courseResults.length === 1 ? "course" : "courses"}
          </p>
        ) : null}
      </div>

      {isSearching && courseResults.length > 0 ? (
        <div className="course-search-results">
          <h3>Courses</h3>
          <ul>
            {courseResults.map((course) => (
              <li key={course.href}>
                <Link href={course.href}>
                  <span>{course.name}</span>
                  <em>{course.category}</em>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {isSearching && categoryResults.length === 0 && courseResults.length === 0 ? (
        <p className="course-search-empty">
          No courses or categories match “{query.trim()}”.
        </p>
      ) : null}

      {/* Courses Grid */}
      <div className="grid-container">
        {categoryResults.map((course, index) => (
          <div key={index} className="card-perspective-wrapper">
            <div
              className="card"
              onClick={() => (window.location.href = course.link)}
            >
              {/* Image */}
              <div className="card-image-wrapper">
                <Image
                  src={course.img}
                  alt={course.title}
                  className="card-image"
                  width={400}
                  height={250}
                  placeholder={typeof course.img === 'string' ? 'empty' : 'blur'}
                  style={{ objectFit: "cover" }}
                />
                <span className="image-badge">{course.badge}</span>
              </div>

              {/* Text Body */}
              <div className="card-body-inner">
                <h3 className="card-title course-card-title-shine">{course.title}</h3>
                <p className="card-text">{course.desc}</p>
              </div>

              {/* Footer: explore text + arrow */}
              <div className="card-footer-row">
                <span className="explore-text">Explore Courses</span>
                <span className="card-cta-arrow" aria-hidden="true">&#8599;</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CourseCategoryPage;
