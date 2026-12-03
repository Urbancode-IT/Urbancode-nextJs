'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGraduationCap, FaBriefcase, FaGlobeAmericas, FaUniversity, FaCheckCircle, FaChevronRight, FaBookOpen, FaUserTie, FaCheckDouble, FaMapMarkerAlt, FaMedal, FaPlus, FaMinus } from 'react-icons/fa';
import Link from 'next/link';
import EnquiryFormModal from "@/app/components/common/EnquiryFormModal.jsx";
import '../StudyAbroad.css';

const StudyInAUSTRALIA = () => {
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
                "q": "How long can I stay in Australia after graduation?",
                "a": "Under the Temporary Graduate visa (Subclass 485), eligible graduates typically receive 18 months for qualifying vocational credentials, 2 years for Bachelor's and coursework Master's degrees, and 3 years for research Master's or PhDs—plus regional study extensions where eligible. Verify latest Department of Home Affairs rules before applying."
        },
        {
                "q": "Are scholarships available for international students?",
                "a": "Australian universities offer merit-based tuition bursaries and competitive government awards such as Australia Awards or Destination Australia, subject to academic cut-offs and deadlines."
        },
        {
                "q": "Can I work while studying in Australia?",
                "a": "Student visa (Subclass 500) holders can generally work up to 48 hours per fortnight while course sessions are active and unlimited hours during scheduled term breaks."
        },
        {
                "q": "What is Overseas Student Health Cover (OSHC)?",
                "a": "OSHC is mandatory health insurance for international students in Australia, helping cover medical visits, hospital care and limited ambulance/prescription services throughout your Subclass 500 visa period."
        },
        {
                "q": "What is the Group of Eight (Go8)?",
                "a": "The Group of Eight is a coalition of eight research-intensive Australian universities known for research output, doctoral programmes and global academic collaborations."
        },
        {
                "q": "Are pathway programs available?",
                "a": "Yes. Accredited ELICOS, Foundation, and Diploma pathway colleges offer structured progression into Bachelor's or Master's programmes when direct entry criteria are not met."
        },
        {
                "q": "What living funds are required for an Australian student visa?",
                "a": "According to Australian Department of Home Affairs guidance, primary Subclass 500 applicants must show access to at least AUD 29,710 per year for living expenses (plus tuition, travel and dependant funds if applicable). Always confirm current official Home Affairs thresholds."
        },
        {
                "q": "Which English tests are accepted for studying in Australia?",
                "a": "IELTS Academic, PTE Academic, and TOEFL iBT are widely accepted across Australian universities and Subclass 500 applications; confirm exact minimum section scores for both admission and visa rules."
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
                    <span className="text-dark fw-bold">Australia</span>
                </div>
            </div>

            {/* Banner Section inside Page content */}
            <div className="container mt-2 mb-5">
                <div className="country-banner-box" 
                    style={{ 
                        backgroundImage: `url('${"https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?auto=format&fit=crop&q=80&w=1920"}')`
                    }}>
                    <div className="country-banner-content">
                        <motion.div 
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <h1 className="country-banner-title text-white">
                                Study in <span className="country-banner-accent">Australia</span>
                            </h1>
                            <p className="country-banner-desc mb-0">
                                Transparent Velachery, Chennai counselling for Australian CRICOS universities, PTE/IELTS targets, GTE/Genuine Student requirements and Subclass 500 documentation.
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
                            <h2 className="fw-bold text-dark mb-4" style={{ fontSize: '2.5rem' }}>Begin Your Journey in <span className="text-success">Australia</span></h2>
                            <p className="text-muted mb-3" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                                Australia combines CRICOS-registered universities, TEQSA-regulated academic quality, and strong applied research across Melbourne, Sydney, Brisbane, Perth, Adelaide and regional university cities.
                            </p>
                            <p className="text-muted mb-4" style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>
                                At Urbancode&apos;s Velachery, Chennai centre, our counsellors guide you on matching your academics to Group of Eight or Australian Technology Network universities, meeting PTE/IELTS requirements, preparing Genuine Student statements, and organizing OSHC and financial evidence accurately.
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
                            <h2 className="fw-bold text-dark mb-4">Key Advantages of <span className="text-success">Australia</span></h2>
                            <ul className="list-unstyled">
                                
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>1.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Globally recognised Group of Eight (Go8) and applied technology universities</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>2.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Temporary Graduate visa (Subclass 485) work rights from 18 months up to 3 years (with regional extensions where eligible)</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>3.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>High minimum wage and permission to work while studying</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>4.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Incredible natural beauty and high standard of living</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>5.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Strong focus on technological innovation and research</span>
                                </li>
                                <li className="d-flex align-items-start mb-3">
                                    <span className="text-success fw-bold me-3" style={{ fontSize: '1.1rem' }}>6.</span>
                                    <span className="text-muted" style={{ fontSize: '1.05rem' }}>Safe, friendly, and diverse society</span>
                                </li>
                            </ul>
                        </div>
                        <div className="col-lg-5">
                            <div className="card border-0 rounded-4 shadow-sm" style={{ backgroundColor: '#fcf6e3' }}>
                                <div className="card-body p-4 p-lg-5 text-center">
                                    <h4 className="fw-bold mb-4 text-dark">Your Pathway to Success in Australia</h4>
                                    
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
                                Under the Australian Qualifications Framework (AQF), students progress cleanly through Diplomas, 3-to-4-year Bachelor&apos;s degrees, 1.5-to-2-year Master&apos;s degrees (coursework or research), and Doctoral studies.
                            </p>
                            <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                Popular study choices for students from Tamil Nadu include Information Technology, Cybersecurity, Data Analytics, Civil &amp; Mining Engineering, Accounting &amp; Finance, Nursing, Public Health, and Construction Management.
                            </p>
                        </div>
                        <div className="col-md-6">
                            <h3 className="fw-bold text-dark mb-4">Undergraduate & Postgraduate Opportunities</h3>
                            <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                Australian programmes integrate work-integrated learning (WIL) placements and industry capstones, with February and July main intakes (plus selected November intakes).
                            </p>
                            <p className="text-muted" style={{ lineHeight: '1.8' }}>
                                Book a consultation in Velachery to review CRICOS course codes, tuition scholarships, regional study incentives, and up-to-date Subclass 500 financial documentation rules.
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
                        <p className="text-muted">Find quick answers to common queries about studying in Australia</p>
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
                courseName="Study in Australia"
                leadPlace="Study in Australia page , enquiry" 
            />
            
            {/* Style handled globally in StudyAbroad.css */}
        </div>
    );
};

export default StudyInAUSTRALIA;
