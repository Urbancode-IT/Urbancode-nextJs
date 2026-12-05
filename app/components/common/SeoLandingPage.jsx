"use client";

import React, { useState } from "react";
import Link from "next/link";
import EnquiryFormModal from "@/app/components/common/EnquiryFormModal";
import { getBranchAwarePath } from "@/lib/branchSeo.mjs";
import { FaCheckCircle, FaMapMarkerAlt, FaPhoneAlt, FaChevronDown, FaArrowRight } from "react-icons/fa";
import "./SeoLandingPage.css";

export default function SeoLandingPage({
  eyebrow,
  h1,
  subtitle,
  primaryCtaLabel = "Book Free Career Counselling",
  courseNameForForm = "Help me choose my course",
  isSelectMode = true,
  leadPlace = "SEO Landing Page",
  useCourseEnquiryApi = true,
  highlights = [],
  featuredCourses = [],
  branchInfo = null,
  branchSlug = null,
  faqs = [],
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalCourse, setModalCourse] = useState(courseNameForForm);
  const [modalSelectMode, setModalSelectMode] = useState(isSelectMode);
  const [openFaq, setOpenFaq] = useState(0);
  const allCoursesHref = getBranchAwarePath("/courses", branchSlug);
  const getCourseHref = (href) => getBranchAwarePath(href, branchSlug);

  const openGeneralEnquiry = () => {
    setModalCourse(courseNameForForm);
    setModalSelectMode(isSelectMode);
    setIsModalOpen(true);
  };

  const openCourseEnquiry = (courseTitle) => {
    setModalCourse(courseTitle);
    setModalSelectMode(false);
    setIsModalOpen(true);
  };

  return (
    <main className="slp-root">
      {/* Hero */}
      <section className="slp-hero">
        <div className="slp-container">
          <div className={`slp-hero-grid${branchInfo ? " has-branch" : ""}`}>
            <div>
              <h1 className="slp-title">{h1}</h1>
              <p className="slp-subtitle">{subtitle}</p>
              <div className="slp-hero-actions">
                <button
                  type="button"
                  onClick={openGeneralEnquiry}
                  className="slp-btn-primary"
                >
                  {primaryCtaLabel} <FaArrowRight />
                </button>
                <Link href={allCoursesHref} className="slp-btn-secondary">
                  Browse All Courses
                </Link>
              </div>
            </div>

            {branchInfo && (
              <div className="slp-branch-card">
                <h2 className="slp-branch-title">
                  <FaMapMarkerAlt />
                  {branchInfo.title}
                </h2>
                <p className="slp-branch-addr">{branchInfo.address}</p>
                <a href={`tel:${branchInfo.phoneHref}`} className="slp-branch-phone">
                  <FaPhoneAlt />
                  {branchInfo.phoneDisplay}
                </a>
                {branchInfo.timings && (
                  <p className="slp-branch-timings">{branchInfo.timings}</p>
                )}
                <button
                  type="button"
                  onClick={openGeneralEnquiry}
                  className="slp-branch-btn"
                >
                  Request Callback
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Highlights */}
      {highlights.length > 0 && (
        <section className="slp-section">
          <div className="slp-container">
            <div className="slp-sec-head">
              <div>
                <p className="slp-sec-eyebrow">Why Urbancode</p>
                <h2 className="slp-sec-title">Built for Practical Job Readiness</h2>
              </div>
            </div>
            <div className="slp-grid-3">
              {highlights.map((item, idx) => (
                <div className="slp-highlight-card" key={idx}>
                  <div className="slp-highlight-top">
                    <span className="slp-check-badge" aria-hidden="true">
                      <FaCheckCircle />
                    </span>
                    <h3 className="slp-card-title">{item.title}</h3>
                  </div>
                  <p className="slp-card-desc">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Featured Courses Grid */}
      {featuredCourses.length > 0 && (
        <section className="slp-section slp-section-soft">
          <div className="slp-container">
            <div className="slp-sec-head">
              <div>
                <p className="slp-sec-eyebrow">Programs</p>
                <h2 className="slp-sec-title">Recommended Training Programs</h2>
              </div>
              <Link href={allCoursesHref} className="slp-sec-link">
                View all categories <FaArrowRight />
              </Link>
            </div>
            <div className="slp-grid-3">
              {featuredCourses.map((course, idx) => (
                <article className="slp-course-card" key={idx}>
                  <div>
                    <span className="slp-course-tag">
                      {course.tag || "Job-Ready Program"}
                    </span>
                    <h3 className="slp-course-title">{course.title}</h3>
                    <p className="slp-card-desc">{course.desc}</p>
                  </div>
                  <div className="slp-course-actions">
                    <Link href={getCourseHref(course.href)} className="slp-course-btn-link">
                      View Course Details
                    </Link>
                    <button
                      type="button"
                      onClick={() => openCourseEnquiry(course.crmName || course.title)}
                      className="slp-course-btn-enquire"
                    >
                      Enquire Now
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      {faqs.length > 0 && (
        <section className="slp-section">
          <div className="slp-container slp-faq-wrap">
            <div className="slp-sec-head" style={{ justifyContent: "center", textAlign: "center" }}>
              <div>
                <p className="slp-sec-eyebrow">FAQ</p>
                <h2 className="slp-sec-title">Frequently Asked Questions</h2>
              </div>
            </div>
            <div className="slp-faq-list">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={idx} className={`slp-faq-item${isOpen ? " is-open" : ""}`}>
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="slp-faq-q"
                      aria-expanded={isOpen}
                    >
                      <span>{faq.q}</span>
                      <FaChevronDown className="slp-faq-chevron" />
                    </button>
                    {isOpen && <p className="slp-faq-a">{faq.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Bottom Lead Banner */}
      <section className="slp-cta-section">
        <div className="slp-cta-card">
          <h2 className="slp-cta-title">Ready to Start Your Career Journey?</h2>
          <p className="slp-cta-desc">
            Speak with our academic &amp; career counsellors for batch schedules, fees, demo classes and syllabus details.
          </p>
          <button
            type="button"
            onClick={openGeneralEnquiry}
            className="slp-btn-primary"
          >
            {primaryCtaLabel} <FaArrowRight />
          </button>
        </div>
      </section>

      <EnquiryFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        courseName={modalCourse}
        isSelectMode={modalSelectMode}
        useCourseEnquiryApi={useCourseEnquiryApi}
        leadPlace={leadPlace}
        thankYouUrl={
          branchSlug ? `/thankyou/${branchSlug}` : "/thankyou"
        }
      />
    </main>
  );
}
