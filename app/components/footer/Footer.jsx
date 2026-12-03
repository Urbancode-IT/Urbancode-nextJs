'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaLinkedin, FaFacebookF, FaInstagram, FaYoutube, FaWhatsapp } from "react-icons/fa";
import "./Footer.css";

function Footer() {
  const pathname = usePathname();
  const isFeedbackPage = pathname.startsWith('/feedback');

  if (isFeedbackPage) return null;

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
              <li><Link href="/"> Home</Link></li>
              <li><Link href="/about-us"> About Us</Link></li>
              <li><Link href="/contact-us"> Contact Us</Link></li>
              <li><Link href="/portfolio"> Portfolio</Link></li>
              <li><Link href="/blogs">Blogs</Link></li>
            </ul>
          </div>

          {/* Demand Software Courses */}
          <div className="col-6 col-md-6 col-lg-auto col-xl-auto">
            <h4>Trending Courses</h4>
            <ul className="list-unstyled">
              <li><Link href="/generative-ai-training-in-chennai"> Generative AI</Link></li>
              <li><Link href="/ai-powered-fullstack-training-in-chennai"> AI-Powered Full Stack</Link></li>
              <li><Link href="/nextjs-development-training-in-chennai"> Next.js Development</Link></li>
              <li><Link href="/python-full-stack-training-in-chennai"> Python Full Stack</Link></li>
              <li><Link href="/data-analytics-training-in-chennai"> Data Analytics</Link></li>
              <li><Link href="/aws-training-in-chennai"> AWS Cloud</Link></li>
              <li><Link href="/software-testing-course-in-chennai"> Software Testing</Link></li>
            </ul>
          </div>

          {/* Kids Courses */}
          <div className="col-6 col-md-6 col-lg-auto col-xl-auto">
            <h4>Kids Courses</h4>
            <ul className="list-unstyled">
              <li><Link href="/python-core-kids-training-in-chennai"> Core Python</Link></li>
              <li><Link href="/ai-and-ml-kids-training-in-chennai"> AI & ML</Link></li>
              <li><Link href="/junior-web-development-kids-training-in-chennai"> Web Dev</Link></li>
              <li><Link href="/graphic-designing-kids-training-in-chennai"> Graphics</Link></li>
              <li><Link href="/c-programming-kids-training-in-chennai"> C Programming</Link></li>
            </ul>
          </div>

          {/* Career + Study Abroad: stacked on mobile (right of Kids), side-by-side on desktop */}
          <div className="col-6 col-md-6 col-lg-auto col-xl-auto footer-career-study">
            <div className="footer-career-study-block">
              <h4>Career</h4>
              <ul className="list-unstyled">
                <li><Link href="/be-our-mentor"> Mentor</Link></li>
                <li><Link href="/internship"> Internship</Link></li>
                <li><Link href="/jobs"> Job Portal</Link></li>
              </ul>
            </div>

            <div className="footer-career-study-block">
              <h4>Study Abroad</h4>
              <ul className="list-unstyled">
                <li><Link href="/study-abroad"> Admissions</Link></li>
                <li>
                  <Link href="/study-abroad#english-proficiency"> IELTS | PTE</Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Policies */}
          <div className="col-6 col-md-6 col-lg-auto col-xl-auto">
            <h4>Policies</h4>
            <ul className="list-unstyled">
              <li><Link href="/terms-and-conditions"> Terms & Conditions</Link></li>
              <li><Link href="/privacy-policy"> Privacy Policy</Link></li>
              <li><Link href="/policies"> Institute Policies</Link></li>
              <li><Link href="/disclaimer"> Disclaimer</Link></li>
              <li><Link href="/cookie-policy"> Cookie Policy</Link></li>
            </ul>
          </div>

        </div>
      </div>

      {/* Footer bottom bar */}
      <div className="container-fluid footer-bottom text-center mt-4">
        <p className="m-0 py-3">
          Copyright © 2026 Urbancode Edutech Solutions Private Limited. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
