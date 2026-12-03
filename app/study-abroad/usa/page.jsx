'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGraduationCap, FaBriefcase, FaGlobeAmericas, FaUniversity, FaCheckCircle, FaChevronRight, FaBookOpen, FaUserTie, FaCheckDouble, FaMapMarkerAlt, FaMedal, FaPlus, FaMinus } from 'react-icons/fa';
import Link from 'next/link';
import EnquiryFormModal from "@/app/components/common/EnquiryFormModal.jsx";
import '../StudyAbroad.css';

const StudyInUSA = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [openFaq, setOpenFaq] = useState(-1);
    const [faqPage, setFaqPage] = useState(0);

    const faqs = [
        {
                "q": "Does Urbancode provide Study Abroad counselling in Chennai?",
                "a": "Yes. Urbancode Study Abroad counselling is available in Velachery, Chennai. We help with profile assessment, university shortlisting, applications, SOP guidance, English test prep support and visa documentation. Admissions and visas are never guaranteed."
        },
        {
                "q": "When should I start my study abroad application?",
                "a": "Most students begin 8 to 12 months before the intake. Earlier planning helps with tests, documents, shortlisting and deadlines. Book a counselling session in Velachery to map a realistic timeline for your destination."
        },
        {
                "q": "How does the U.S. F-1 student visa interview work?",
                "a": "After receiving your I-20 from a SEVP-certified institution and paying the SEVIS I-901 fee, you complete the DS-160 and attend a consular interview. Approval is decided by the visa officer based on academic clarity, university fit, financial documentation and home-country ties—visas are never guaranteed."
        },
        {
                "q": "What are the basic requirements for studying in the USA?",
                "a": "You typically need a valid passport, Form I-20 from an accredited U.S. university, academic transcripts, English proficiency scores (IELTS, TOEFL or DET where accepted), standardised test scores if required by the department, and verifiable financial support documents."
        },
        {
                "q": "How do I apply for an F-1 student visa?",
                "a": "Once admitted, obtain your I-20 form from the U.S. university, pay the SEVIS fee, submit Form DS-160 online, book biometrics and consular interview appointments, and carry original academic and funding records. Check official U.S. Travel Docs / State Department guidance for current procedures."
        },
        {
                "q": "Can I work while studying in the USA?",
                "a": "F-1 students are generally permitted to work on-campus up to 20 hours per week during academic semesters and full-time during official breaks, while off-campus work requires prior authorisation such as CPT or OPT."
        },
        {
                "q": "What makes the U.S. undergraduate curriculum flexible?",
                "a": "Many U.S. bachelor's degrees follow a liberal arts and sciences structure where students explore foundational electives before declaring a major, and graduate degrees frequently allow interdisciplinary coursework across labs and departments."
        },
        {
                "q": "What are OPT and CPT?",
                "a": "Curricular Practical Training (CPT) supports degree-linked internships during study, while Optional Practical Training (OPT) permits 12 months of post-study work authorization—with an additional 24-month extension (up to 36 months total) for qualifying STEM degree holders."
        },
        {
                "q": "Are scholarships or assistantships available in the USA?",
                "a": "Yes. Many U.S. universities offer merit scholarships, graduate research assistantships (RA), and teaching assistantships (TA) that can offset part of tuition or stipends, subject to competitive departmental selection."
        },
        {
                "q": "What tuition and living costs should I budget for the USA?",
                "a": "Total costs vary widely between public state universities, private institutions, and cities—typically from USD 25,000 to over USD 65,000 per year combined for tuition and living expenses. Refer to your university's official I-20 estimate."
        },
        {
                "q": "What is a GPA and why is it important?",
                "a": "GPA (Grade Point Average) is a number that represents your academic performance. US universities use it to evaluate your eligibility for admission and scholarships."
        },
        {
                "q": "Do I need SAT or GRE scores?",
                "a": "Many universities have become test-optional, but top-tier institutions may still require SAT (for bachelors) or GRE/GMAT (for masters) scores. It depends on the specific university."
        }
];
    const faqsPerPage = 5;
    const totalPages = Math.ceil(faqs.length / faqsPerPage);
    const displayedFaqs = faqs.slice(faqPage * faqsPerPage, (faqPage + 1) * faqsPerPage);

    const handleNextFaqPage = () => {
        if (faqPage < totalPages - 1) {
            setFaqPage(faqPage + 1);
            setOpenFaq(-1);
        }
    };

    const handlePrevFaqPage = () => {
        if (faqPage > 0) {
            setFaqPage(faqPage - 1);
            setOpenFaq(-1);
        }
    };

    return (
        <div className="study-abroad-container bg-light min-vh-100 pb-5">
            {/* Breadcrumb */}
            <div className="container pt-4 pb-2">
                <div className="d-flex align-items-center text-muted small fw-medium">
                    <Link href="/" className="text-decoration-none text-muted hover-success">Home</Link>
                    <FaChevronRight className="mx-2" style={{ fontSize: '0.7rem' }} />
                    <Link href="/study-abroad" className="text-decoration-none text-muted hover-success">Study Abroad</Link>
                    <FaChevronRight className="mx-2" style={{ fontSize: '0.7rem' }} />
                    <span className="text-dark fw-bold">USA</span>
                </div>
            </div>

            {/* Banner Section inside Page content */}
            <div className="container mt-2 mb-5">
                <div className="country-banner-box" 
                    style={{ 
                        backgroundImage: `url('${"https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&q=80&w=1920"}')`
                    }}>
                    <div className="country-banner-content">
                        <motion.div 
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="country-banner-title text-white">
                                Study in <span className="country-banner-accent">USA</span>
                            </h1>
                            <p className="country-banner-desc mb-0">
                                Transparent admissions counselling from Velachery, Chennai for U.S. STEM, business and research degrees, funding research, and F-1 visa readiness.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Intro & Promo Card Section */}
            <section className="section-padding py-3">
                <div className="container">
                    <div className="row align-items-center g-5">
                        <div className="col-lg-7">
                            <h2 className="fw-bold text-dark mb-4" style={{ fontSize: '2.5rem' }}>Begin Your Journey in <span className="text-success">USA</span></h2>
                            <p className="text-muted mb-3" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                                Studying in the USA gives Indian students access to research-intensive laboratories, interdisciplinary degree pathways, and over 4,000 accredited colleges ranging from public state universities to private research institutions.
                            </p>
                            <p className="text-muted mb-4" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                                At Urbancode&apos;s Velachery, Chennai desk, our study abroad counsellors help you match target U.S. universities to your academic profile, budget, SOP narrative, and scholarship eligibility—keeping timelines realistic from shortlisting through F-1 interview preparation.
                            </p>
                            <button onClick={() => setIsModalOpen(true)} className="btn btn-success px-4 py-2 rounded-pill fw-bold shadow-sm">
                                Request Callback
                            </button>
                        </div>
                        <div className="col-lg-5">
                            <div className="card border-0 rounded-4 overflow-hidden position-relative shadow-lg" style={{ background: 'linear-gradient(135deg, #ff7e67 0%, #ff5b4f 100%)', color: 'white' }}>
                                <div className="card-body p-5 position-relative z-index-1 text-center">
                                    <div className="mb-4">
                                        <div className="d-inline-flex align-items-center justify-content-center bg-white text-danger rounded-circle shadow" style={{ width: '80px', height: '80px', fontSize: '30px' }}>
                                            <FaMedal />
                                        </div>
                                    </div>
                                    <h3 className="fw-bold mb-3">Fund Your Education</h3>
                                    <p className="mb-4" style={{ fontSize: '0.95rem', opacity: '0.9', lineHeight: '1.6' }}>
                                        Urbancode counsellors in Velachery, Chennai help you identify scholarship options you may be eligible for and guide you through related applications. Scholarship awards depend on university criteria and are never guaranteed.
                                    </p>
                                    <button onClick={() => setIsModalOpen(true)} className="btn btn-dark w-100 rounded-pill py-3 fw-bold">
                                        Request Callback
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Highlights Section */}
            <section className="section-padding py-5 bg-white">
                <div className="container">
                    <div className="row g-5 align-items-center">
                        <div className="col-lg-7">
                            <h2 className="fw-bold text-dark mb-4">Key Advantages of <span className="text-success">USA</span></h2>
                            <ul className="list-unstyled">
                                
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>1.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Flexible tuition pathways across public universities, assistantships and 2+2 community college transfers</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>2.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Accredited public and private research universities across 50 states</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>3.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Merit scholarships, research assistantships (RA) and teaching assistantships (TA) based on eligibility</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>4.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Strong global employer demand across software, data science, biotechnology and finance</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>5.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Up to 12 months OPT, plus a 24-month STEM OPT extension for qualifying degrees</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>6.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Funded university R&amp;D centres, incubators and industry-sponsored capstone labs</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>7.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Flexible curriculum supporting double majors, minors and elective exploration</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>8.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>4,000+ degree-granting institutions covering Fall, Spring and Summer intakes</span>
                                </li>
                            </ul>
                        </div>
                        <div className="col-lg-5">
                            <div className="card border-0 rounded-4 shadow-sm" style={{ backgroundColor: '#fcf6e3' }}>
                                <div className="card-body p-4 p-lg-5 text-center">
                                    <h4 className="fw-bold mb-4 text-dark">Your Pathway to Success in USA</h4>
                                    
                                    <div className="row g-3 mb-4">
                                        <div className="col-6">
                                            <div className="bg-white p-3 rounded-3 shadow-sm h-100">
                                                <FaUserTie className="text-warning fs-3 mb-2" />
                                                <h6 className="fw-bold mb-0 text-dark" style={{ fontSize: '0.9rem' }}>Personalised Guidance</h6>
                                            </div>
                                        </div>
                                        <div className="col-6">
                                            <div className="bg-white p-3 rounded-3 shadow-sm h-100">
                                                <FaBookOpen className="text-primary fs-3 mb-2" />
                                                <h6 className="fw-bold mb-0 text-dark" style={{ fontSize: '0.9rem' }}>English Coaching</h6>
                                            </div>
                                        </div>
                                        <div className="col-6">
                                            <div className="bg-white p-3 rounded-3 shadow-sm h-100">
                                                <FaUniversity className="text-danger fs-3 mb-2" />
                                                <h6 className="fw-bold mb-0 text-dark" style={{ fontSize: '0.9rem' }}>University Shortlist</h6>
                                            </div>
                                        </div>
                                        <div className="col-6">
                                            <div className="bg-white p-3 rounded-3 shadow-sm h-100">
                                                <FaCheckDouble className="text-success fs-3 mb-2" />
                                                <h6 className="fw-bold mb-0 text-dark" style={{ fontSize: '0.9rem' }}>Visa Documentation Guidance</h6>
                                            </div>
                                        </div>
                                    </div>
                                    <button onClick={() => setIsModalOpen(true)} className="btn btn-dark w-100 rounded-pill py-3 fw-bold shadow-sm">
                                        Request Callback
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Educational Info Section */}
            <section className="section-padding py-5">
                <div className="container">
                    <div className="row g-5">
                        <div className="col-md-6">
                            <h3 className="fw-bold text-dark mb-4">Popular Academic Disciplines</h3>
                            <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                U.S. higher education spans Associate degrees (2 years), Bachelor&apos;s degrees (typically 4 years), Master&apos;s programmes (1.5 to 2 years), and Doctoral research tracks. Many STEM-designated programmes qualify eligible F-1 graduates for extended practical training.
                            </p>
                            <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                High-demand disciplines for Indian applicants include Computer Science, Data Science, Cloud Engineering, Artificial Intelligence, Cybersecurity, Financial Analytics, Biotechnology, and Supply Chain Management.
                            </p>
                        </div>
                        <div className="col-md-6">
                            <h3 className="fw-bold text-dark mb-4">Undergraduate & Postgraduate Opportunities</h3>
                            <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                U.S. universities combine credit-based flexibility with hands-on research assistantships, CPT summer internships, and industry projects across hubs like California, Texas, Massachusetts, New York, and Illinois.
                            </p>
                            <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                Our Velachery Study Abroad team helps you evaluate public vs private tuition tiers, IELTS/TOEFL/DET and GRE/GMAT requirements, and realistic I-20 funding planning before submission.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section-padding py-5 bg-white">
                <div className="container" style={{ maxWidth: '850px' }}>
                    <div className="text-center mb-5">
                        <h3 className="fw-bold text-dark mb-2">Got Questions? We have Answers</h3>
                        <p className="text-muted">Find quick answers to common queries about studying in USA</p>
                    </div>
                    
                    <div className="faq-container">
                        <AnimatePresence mode="wait">
                            <motion.div 
                                key={faqPage}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                {displayedFaqs.map((faq, idx) => {
                                    const actualIndex = (faqPage * faqsPerPage) + idx;
                                    const isOpen = openFaq === actualIndex;
                                    return (
                                        <div key={actualIndex} className="study-faq-item mb-3">
                                            <button 
                                                className="study-faq-question" 
                                                onClick={() => setOpenFaq(isOpen ? -1 : actualIndex)}
                                            >
                                                <span>{faq.q}</span>
                                                <div className="study-faq-btn-circle flex-shrink-0 ms-3">
                                                    {isOpen ? <FaMinus size={12} /> : <FaPlus size={12} />}
                                                </div>
                                            </button>
                                            <div 
                                                className="study-faq-answer-wrapper"
                                                style={{
                                                    maxHeight: isOpen ? '400px' : '0px',
                                                }}
                                            >
                                                <p className="study-faq-answer-text">{faq.a}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </motion.div>
                        </AnimatePresence>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="study-faq-pagination">
                                <button 
                                    className="study-faq-nav-btn prev"
                                    onClick={handlePrevFaqPage}
                                    disabled={faqPage === 0}
                                    aria-label="Previous Page"
                                >
                                    ❮
                                </button>
                                
                                <div className="study-faq-dots">
                                    {[...Array(totalPages)].map((_, i) => (
                                        <span
                                            key={i}
                                            className={`study-faq-dot ${faqPage === i ? 'active' : ''}`}
                                            onClick={() => {
                                                setFaqPage(i);
                                                setOpenFaq(-1);
                                            }}
                                        ></span>
                                    ))}
                                </div>

                                <button 
                                    className="study-faq-nav-btn next"
                                    onClick={handleNextFaqPage}
                                    disabled={faqPage === totalPages - 1}
                                    aria-label="Next Page"
                                >
                                    ❯
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* All Other Destinations Suggestion */}
            <section className="section-padding py-5 bg-light">
                <div className="container">
                    <h3 className="fw-bold text-dark mb-5 text-center">Discover More Global Opportunities</h3>
                    <div className="row g-4 justify-content-center">
                        
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <Link href="/study-abroad/uk" className="text-decoration-none">
                                <motion.div className="card border-0 rounded-4 overflow-hidden shadow-sm h-100"
                                    whileHover={{ y: -8, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}>
                                    <div style={{ height: '180px', backgroundImage: `url('${"https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=1920"}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                                    <div className="card-body p-3 text-center bg-white">
                                        <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.1rem' }}>Study in UK</h5>
                                        <span className="text-success fw-bold d-flex align-items-center justify-content-center gap-1" style={{ fontSize: '0.9rem' }}>
                                            Explore <FaChevronRight size={10} />
                                        </span>
                                    </div>
                                </motion.div>
                            </Link>
                        </div>
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <Link href="/study-abroad/canada" className="text-decoration-none">
                                <motion.div className="card border-0 rounded-4 overflow-hidden shadow-sm h-100"
                                    whileHover={{ y: -8, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}>
                                    <div style={{ height: '180px', backgroundImage: `url('${"https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&q=80&w=1920"}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                                    <div className="card-body p-3 text-center bg-white">
                                        <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.1rem' }}>Study in Canada</h5>
                                        <span className="text-success fw-bold d-flex align-items-center justify-content-center gap-1" style={{ fontSize: '0.9rem' }}>
                                            Explore <FaChevronRight size={10} />
                                        </span>
                                    </div>
                                </motion.div>
                            </Link>
                        </div>
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <Link href="/study-abroad/australia" className="text-decoration-none">
                                <motion.div className="card border-0 rounded-4 overflow-hidden shadow-sm h-100"
                                    whileHover={{ y: -8, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}>
                                    <div style={{ height: '180px', backgroundImage: `url('${"https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=1920"}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                                    <div className="card-body p-3 text-center bg-white">
                                        <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.1rem' }}>Study in Australia</h5>
                                        <span className="text-success fw-bold d-flex align-items-center justify-content-center gap-1" style={{ fontSize: '0.9rem' }}>
                                            Explore <FaChevronRight size={10} />
                                        </span>
                                    </div>
                                </motion.div>
                            </Link>
                        </div>
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <Link href="/study-abroad/germany" className="text-decoration-none">
                                <motion.div className="card border-0 rounded-4 overflow-hidden shadow-sm h-100"
                                    whileHover={{ y: -8, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}>
                                    <div style={{ height: '180px', backgroundImage: `url('${"https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=1920"}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                                    <div className="card-body p-3 text-center bg-white">
                                        <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.1rem' }}>Study in Germany</h5>
                                        <span className="text-success fw-bold d-flex align-items-center justify-content-center gap-1" style={{ fontSize: '0.9rem' }}>
                                            Explore <FaChevronRight size={10} />
                                        </span>
                                    </div>
                                </motion.div>
                            </Link>
                        </div>
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <Link href="/study-abroad/ireland" className="text-decoration-none">
                                <motion.div className="card border-0 rounded-4 overflow-hidden shadow-sm h-100"
                                    whileHover={{ y: -8, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}>
                                    <div style={{ height: '180px', backgroundImage: `url('${"https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?auto=format&fit=crop&q=80&w=1920"}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                                    <div className="card-body p-3 text-center bg-white">
                                        <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.1rem' }}>Study in Ireland</h5>
                                        <span className="text-success fw-bold d-flex align-items-center justify-content-center gap-1" style={{ fontSize: '0.9rem' }}>
                                            Explore <FaChevronRight size={10} />
                                        </span>
                                    </div>
                                </motion.div>
                            </Link>
                        </div>
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <Link href="/study-abroad/new-zealand" className="text-decoration-none">
                                <motion.div className="card border-0 rounded-4 overflow-hidden shadow-sm h-100"
                                    whileHover={{ y: -8, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}>
                                    <div style={{ height: '180px', backgroundImage: `url('${"https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1920"}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                                    <div className="card-body p-3 text-center bg-white">
                                        <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.1rem' }}>Study in New Zealand</h5>
                                        <span className="text-success fw-bold d-flex align-items-center justify-content-center gap-1" style={{ fontSize: '0.9rem' }}>
                                            Explore <FaChevronRight size={10} />
                                        </span>
                                    </div>
                                </motion.div>
                            </Link>
                        </div>
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <Link href="/study-abroad/singapore" className="text-decoration-none">
                                <motion.div className="card border-0 rounded-4 overflow-hidden shadow-sm h-100"
                                    whileHover={{ y: -8, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}>
                                    <div style={{ height: '180px', backgroundImage: `url('${"https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&q=80&w=1920"}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                                    <div className="card-body p-3 text-center bg-white">
                                        <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.1rem' }}>Study in Singapore</h5>
                                        <span className="text-success fw-bold d-flex align-items-center justify-content-center gap-1" style={{ fontSize: '0.9rem' }}>
                                            Explore <FaChevronRight size={10} />
                                        </span>
                                    </div>
                                </motion.div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            <EnquiryFormModal 
                isOpen={isModalOpen} 
                onClose={() => setIsModalOpen(false)} 
                courseName="Study in USA"
                leadPlace="Study in USA page , enquiry" 
            />
            
            {/* Style handled globally in StudyAbroad.css */}
        </div>
    );
};

export default StudyInUSA;
