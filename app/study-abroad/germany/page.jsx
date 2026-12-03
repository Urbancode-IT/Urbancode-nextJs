'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGraduationCap, FaBriefcase, FaGlobeAmericas, FaUniversity, FaCheckCircle, FaChevronRight, FaBookOpen, FaUserTie, FaCheckDouble, FaMapMarkerAlt, FaMedal, FaPlus, FaMinus } from 'react-icons/fa';
import Link from 'next/link';
import EnquiryFormModal from "@/app/components/common/EnquiryFormModal.jsx";
import '../StudyAbroad.css';

const StudyInGERMANY = () => {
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
                "q": "Is higher education tuition-free at public universities in Germany?",
                "a": "Most German public universities charge no standard tuition fees for consecutive Bachelor's and Master's programmes, though students pay a modest semester contribution (Semesterbeitrag, often EUR 150–400). Note exceptions: Baden-Württemberg charges non-EU tuition, and select universities (such as TU Munich or private institutions) charge tuition fees."
        },
        {
                "q": "Do I need to speak German to study in Germany?",
                "a": "Many public and private Master's degrees in engineering, data science and management are taught fully in English, while German-taught undergraduate tracks require TestDaF or DSH—and learning basic German helps significantly with internships and daily life."
        },
        {
                "q": "What is a Blocked Account (Sperrkonto) and APS certification?",
                "a": "Indian applicants generally require an APS (Academic Evaluation Centre) certificate plus a Blocked Account (Sperrkonto) holding the German Federal Foreign Office minimum annual living amount (verify current threshold before applying) for student visa filing."
        },
        {
                "q": "Can I stay in Germany after graduating?",
                "a": "Non-EU graduates from recognised German higher-education institutions can generally apply for an 18-month job-seeker residence permit to find qualified employment matching their degree. Always verify current Make it in Germany / embassy rules."
        },
        {
                "q": "What is the difference between a University (Universität) and a UAS (Hochschule/FH)?",
                "a": "Universitäten emphasise theoretical research and doctoral pathways, while Universities of Applied Sciences (Fachhochschulen / Hochschulen für angewandte Wissenschaften) focus on applied engineering, business and mandatory industry internships."
        },
        {
                "q": "Can I work part-time while studying in Germany?",
                "a": "Under current German residence rules for international students, students from outside the EU/EEA may work up to 140 full days (or 280 half days) per year, or up to 20 hours per week under student-employment exemptions—confirm current Federal Foreign Office rules."
        },
        {
                "q": "How does student housing work in German university cities?",
                "a": "Subsidised Studentenwerk dormitories offer lower rent than private rentals and shared flats (WGs), so early applications upon receiving your university admit are strongly recommended."
        },
        {
                "q": "What are the main intake seasons in Germany?",
                "a": "The primary intake is the Winter semester (September/October start, deadlines typically January–July), with a smaller Summer semester (March/April start) offered for selected degrees."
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
                    <span className="text-dark fw-bold">Germany</span>
                </div>
            </div>

            {/* Banner Section inside Page content */}
            <div className="container mt-2 mb-5">
                <div className="country-banner-box" 
                    style={{ 
                        backgroundImage: `url('${"https://images.unsplash.com/photo-1467269204594-9661b134dd2b?auto=format&fit=crop&q=80&w=1920"}')`
                    }}>
                    <div className="country-banner-content">
                        <motion.div 
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="country-banner-title text-white">
                                Study in <span className="country-banner-accent">Germany</span>
                            </h1>
                            <p className="country-banner-desc mb-0">
                                Transparent Velachery, Chennai guidance for German public &amp; applied-science universities, APS verification, Blocked Account prep and English-taught STEM tracks.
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
                            <h2 className="fw-bold text-dark mb-4" style={{ fontSize: '2.5rem' }}>Begin Your Journey in <span className="text-success">Germany</span></h2>
                            <p className="text-muted mb-3" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                                Germany stands out in continental Europe for engineering, automotive systems, robotics and applied sciences—offering English-taught Master&apos;s options and low or zero tuition at many public universities (subject to semester contributions and state/institution policies).
                            </p>
                            <p className="text-muted mb-4" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                                From Urbancode&apos;s Velachery, Chennai desk, our counsellors help Indian applicants shortlist suitable TU9, Universität and Hochschule programmes, prepare APS documentation, navigate uni-assist timelines, and structure Blocked Account visa filings clearly.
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
                            <h2 className="fw-bold text-dark mb-4">Key Advantages of <span className="text-success">Germany</span></h2>
                            <ul className="list-unstyled">
                                
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>1.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Low or zero tuition at most German public universities (semester contributions &amp; select state exceptions apply)</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>2.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Globally recognised strength in mechanical, automotive, industrial and software engineering</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>3.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>18-month post-study job-seeker residence permit option for eligible graduates</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>4.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Strong economy offering excellent job prospects</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>5.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Central location in Europe for easy travel</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>6.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>High quality of life with affordable living costs</span>
                                </li>
                            </ul>
                        </div>
                        <div className="col-lg-5">
                            <div className="card border-0 rounded-4 shadow-sm" style={{ backgroundColor: '#fcf6e3' }}>
                                <div className="card-body p-4 p-lg-5 text-center">
                                    <h4 className="fw-bold mb-4 text-dark">Your Pathway to Success in Germany</h4>
                                    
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
                                German universities follow the Bologna structure with 3-to-3.5-year Bachelor&apos;s degrees, 2-year (or 1.5-year) Master&apos;s degrees, and structured Doctoral programmes across both research universities and Universities of Applied Sciences (Hochschulen).
                            </p>
                            <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                Popular English-taught programmes for Indian students include Automotive &amp; Mechanical Engineering, Embedded Systems, Data Science, Renewable Energy, Robotics, Logistics, and International Business.
                            </p>
                        </div>
                        <div className="col-md-6">
                            <h3 className="fw-bold text-dark mb-4">Undergraduate & Postgraduate Opportunities</h3>
                            <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                Many engineering and computing Master&apos;s tracks include mandatory industry internships or funded thesis collaborations with manufacturing and R&amp;D firms in Munich, Stuttgart, Berlin, Aachen and Hamburg.
                            </p>
                            <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                Connect with Urbancode&apos;s Velachery counsellors early—especially to plan APS certificate waiting times, IELTS/TestDaF targets, and public vs private tuition comparisons.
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
                        <p className="text-muted">Find quick answers to common queries about studying in Germany</p>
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
                            <Link href="/study-abroad/usa" className="text-decoration-none">
                                <motion.div className="card border-0 rounded-4 overflow-hidden shadow-sm h-100"
                                    whileHover={{ y: -8, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}>
                                    <div style={{ height: '180px', backgroundImage: `url('${"https://images.unsplash.com/photo-1485738422979-f5c462d49f74?auto=format&fit=crop&q=80&w=1920"}')`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                                    <div className="card-body p-3 text-center bg-white">
                                        <h5 className="fw-bold text-dark mb-2" style={{ fontSize: '1.1rem' }}>Study in USA</h5>
                                        <span className="text-success fw-bold d-flex align-items-center justify-content-center gap-1" style={{ fontSize: '0.9rem' }}>
                                            Explore <FaChevronRight size={10} />
                                        </span>
                                    </div>
                                </motion.div>
                            </Link>
                        </div>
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
                courseName="Study in Germany"
                leadPlace="Study in Germany page , enquiry" 
            />
            
            {/* Style handled globally in StudyAbroad.css */}
        </div>
    );
};

export default StudyInGERMANY;
