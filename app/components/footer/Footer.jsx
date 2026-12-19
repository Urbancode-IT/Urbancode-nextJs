'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaLinkedin, FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";
import {
  getBranchAwarePath,
  getBranchSlugFromPath,
} from "@/lib/branchSeo.mjs";
import "./Footer.css";

function Footer() {
  const pathname = usePathname();
  const isFeedbackPage = pathname.startsWith('/feedback');
  const branchSlug = getBranchSlugFromPath(pathname);
  const branchHref = (href) => getBranchAwarePath(href, branchSlug);

  const hideCollegeCurriculumFooter =
    pathname === "/college-programs/1-month-placement-curriculum" ||
    Boolean(pathname?.startsWith("/college-programs/1-month-placement-curriculum/"));

  if (
    isFeedbackPage ||
    pathname === "/college-programs" ||
    hideCollegeCurriculumFooter ||
    Boolean(pathname?.startsWith("/college-programs/"))
  ) {
    return null;
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="row gy-4 justify-content-lg-between">
          {/* Logo + Social */}
          <div className="col-12 col-md-6 col-lg-3 col-xl-3">
            <div className="footer-logo">
              <img src="/images/home/logo.png" alt="UrbanCode Logo" />
            </div>
            <h4>Social Media</h4>
            <div className="social-icons">
              <a href="https://www.linkedin.com/company/urbanc0de" target="_blank" rel="noopener noreferrer" aria-label="UrbanCode on LinkedIn">
                <FaLinkedin aria-hidden="true" />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61563183054002#" target="_blank" rel="noopener noreferrer" aria-label="UrbanCode on Facebook">
                <FaFacebookF aria-hidden="true" />
              </a>
              <a href="https://www.instagram.com/urbancode_edutech/" target="_blank" rel="noopener noreferrer" aria-label="UrbanCode on Instagram">
                <FaInstagram aria-hidden="true" />
              </a>
              <a href="https://www.youtube.com/channel/UC7ngZ5r2ov-qoXJRjaXJGKA" target="_blank" rel="noopener noreferrer" aria-label="UrbanCode on YouTube">
                <FaYoutube aria-hidden="true" />
              </a>
              {pathname && pathname.startsWith('/study-abroad') ? (
                <a href="/study-abroad-redirect?type=whatsapp" rel="noopener noreferrer" aria-label="Contact UrbanCode on WhatsApp">
                  <FaWhatsapp aria-hidden="true" />
                </a>
              ) : (
                <a href="https://api.whatsapp.com/send/?phone=919878798797&text&type=phone_number&app_absent=0" target="_blank" rel="noopener noreferrer" aria-label="Contact UrbanCode on WhatsApp">
                  <FaWhatsapp aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          {/* Navigation */}
          <div className="col-6 col-md-6 col-lg-auto col-xl-auto">
            <h4>Quick Links</h4>
            <ul className="list-unstyled">
              <li><Link href={branchHref("/")}> Home</Link></li>
              <li><Link href={branchHref("/about-us")}> About Us</Link></li>
              <li><Link href={branchHref("/contact-us")}> Contact Us</Link></li>
              <li><Link href={branchHref("/software-solutions")}>Software solutions</Link></li>
              <li><Link href={branchHref("/kids-courses")}> Kids Space</Link></li>
              <li><Link href={branchHref("/blogs")}>Blogs</Link></li>
            </ul>
          </div>

          {/* Demand Software Courses */}
          <div className="col-6 col-md-6 col-lg-auto col-xl-auto">
            <h4>Trending Courses</h4>
            <ul className="list-unstyled">
              <li><Link href={branchHref("/generative-ai-training-in-chennai")}> Generative AI</Link></li>
              <li><Link href={branchHref("/ai-powered-fullstack-training-in-chennai")}> AI-Powered Full Stack</Link></li>
              <li><Link href={branchHref("/nextjs-development-training-in-chennai")}> Next.js Development</Link></li>
              <li><Link href={branchHref("/python-full-stack-training-in-chennai")}> Python Full Stack</Link></li>
              <li><Link href={branchHref("/data-analytics-training-in-chennai")}> Data Analytics</Link></li>
              <li><Link href={branchHref("/aws-training-in-chennai")}> AWS Cloud</Link></li>
              <li><Link href={branchHref("/software-testing-course-in-chennai")}> Software Testing</Link></li>
              <li><Link href="/100-percent-job-guaranteed-courses-in-chennai">Job Guarantee Courses</Link></li>
            </ul>
          </div>

          {/* Kidspace */}
          <div className="col-6 col-md-6 col-lg-auto col-xl-auto">
            <h4>Kidspace</h4>
            <ul className="list-unstyled">
              <li><Link href={branchHref("/kids-courses")}> All Courses</Link></li>
              <li><Link href={branchHref("/python-core-kids-training-in-chennai")}> Core Python</Link></li>
              <li><Link href={branchHref("/ai-and-ml-kids-training-in-chennai")}> AI & ML</Link></li>
              <li><Link href={branchHref("/junior-web-development-kids-training-in-chennai")}> Web Dev</Link></li>
              <li><Link href={branchHref("/graphic-designing-kids-training-in-chennai")}> Graphics</Link></li>
              <li><Link href={branchHref("/c-programming-kids-training-in-chennai")}> C Programming</Link></li>
            </ul>
          </div>

          {/* College Programs */}
          <div className="col-6 col-md-6 col-lg-auto col-xl-auto">
            <h4>College Programs</h4>
            <ul className="list-unstyled">
              <li><Link href={branchHref("/college-programs")}> All Programs</Link></li>
              <li><Link href={branchHref("/college-programs/1-day-bootcamp")}> 1-Day Bootcamp</Link></li>
              <li><Link href={branchHref("/college-programs#college-contact")}> Request a Call</Link></li>
            </ul>

            {/* Institute location landing pages (linked without a branch suffix) */}
            <h4 className="mt-4">Our Institutes</h4>
            <ul className="list-unstyled">
              <li><Link href="/software-training-institute-in-chennai">Chennai</Link></li>
              <li><Link href="/it-training-institute-in-velachery">Velachery</Link></li>
              <li><Link href="/it-training-institute-in-pallikaranai">Pallikaranai</Link></li>
              <li><Link href="/it-training-institute-in-tirunelveli">Tirunelveli</Link></li>
            </ul>
          </div>

          {/* Career + Study Abroad */}
          <div className="col-6 col-md-6 col-lg-auto col-xl-auto footer-career-study">
            <div className="footer-career-study-block">
              <h4>Career</h4>
              <ul className="list-unstyled">
                <li><Link href={branchHref("/be-our-mentor")}> Mentor</Link></li>
                <li><Link href={branchHref("/internship")}> Internship</Link></li>
                <li><Link href={branchHref("/jobs")}> Job Portal</Link></li>
              </ul>
            </div>

            <div className="footer-career-study-block">
              <h4>Study Abroad</h4>
              <ul className="list-unstyled">
                <li><Link href={branchHref("/study-abroad")}> Admissions</Link></li>
                <li>
                  <Link href={branchHref("/study-abroad#english-proficiency")}> IELTS | PTE</Link>
                </li>
                <li><Link href="/study-abroad-consultants-in-chennai">Study Abroad Consultants</Link></li>
              </ul>
            </div>
          </div>

          {/* Policies */}
          <div className="col-6 col-md-6 col-lg-auto col-xl-auto">
            <h4>Policies</h4>
            <ul className="list-unstyled">
              <li><Link href={branchHref("/terms-and-conditions")}> Terms & Conditions</Link></li>
              <li><Link href={branchHref("/privacy-policy")}> Privacy Policy</Link></li>
              <li><Link href={branchHref("/policies")}> Institute Policies</Link></li>
              <li><Link href={branchHref("/disclaimer")}> Disclaimer</Link></li>
              <li><Link href={branchHref("/cookie-policy")}> Cookie Policy</Link></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Footer bottom bar */}
      <div className="container-fluid footer-bottom text-center mt-4">
        <p className="m-0 py-3">
          Copyright © 2026 Urbancode Edutech Solutions Pvt. Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
