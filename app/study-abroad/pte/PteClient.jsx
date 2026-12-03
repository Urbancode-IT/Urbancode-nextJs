'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FormPhoneInput } from '@/app/components/common/FormPhoneInput';
import { getNameError, getEmailError, getPhoneError } from '@/app/utils/validationUtils';
import { submitEnquiryForm } from '@/lib/api/api';
import { getLeadSource } from '@/app/utils/leadSource';
import { goToThankYou } from '@/lib/navigation/goToThankYou';
import './PtePage.css';

const BG = 'linear-gradient(135deg,#E2F8C8 0%,#DEF6C3 8.33%,#DAF5BE 16.67%,#D7F3B9 25%,#D3F1B4 33.33%,#CFEFAF 41.67%,#CBEEAA 50%,#C8ECA5 58.33%,#C4EAA0 66.67%,#C0E89B 75%,#BDE796 83.33%,#B9E591 91.67%,#B5E38C 100%)';
const ACCENT = '#2F6B12';
const SIDEBAR_BORDER = '#CBEEAA';
const SIDEBAR_CARD_BG = '#F8FDF5';
const ACTIVE_CARD_BG = 'linear-gradient(180deg,rgba(226,248,200,0.54) 0%,rgba(181,227,140,0.54) 100%)';
const ECI_BG = '#F0FBE6';

const MODULES = [
  { num: '01', name: 'Speaking & Writing', desc: 'Read aloud, repeat sentence, describe image, summarise text and essay tasks.' },
  { num: '02', name: 'Reading', desc: 'Multiple choice, re-order paragraphs and reading/writing fill in the blanks.' },
  { num: '03', name: 'Listening', desc: 'Summarise spoken text, highlight incorrect words and write from dictation.' },
];

const PLANS = [
  {
    label: 'Complete PTE',
    hours: '30',
    desc: 'A comprehensive 30-hour program designed for learners seeking end-to-end PTE Academic preparation across the 10–90 score scale.',
    features: [
      'Covers all three test parts – Speaking & Writing, Reading, and Listening',
      'Task-by-task fluency, pronunciation, grammar and vocabulary drills',
      'Timed computer-based strategies and repeat-item practice',
      'Personalised score diagnostics and feedback for continuous progress',
    ],
    active: true,
  },
  {
    label: 'Focused Training',
    hours: '20',
    desc: 'A structured 20-hour program tailored for candidates who already have solid English proficiency but need targeted improvement in specific PTE task types.',
    features: [
      'Targeted coaching on high-weightage Speaking, Writing, Reading or Listening tasks',
      'Emphasis on mic pacing, pronunciation clarity and template-free accuracy',
      'Section-wise time management under timed computer prompts',
      'Guided mock drills to strengthen your target 10–90 score profile',
    ],
    active: false,
  },
  {
    label: 'Crash Course',
    hours: '12',
    desc: 'A fast-paced 12-hour revision program suited for candidates taking the PTE Academic exam shortly.',
    features: [
      'High-impact revision for integrated Speaking, Writing, Reading and Listening items',
      'Most-tested task formats including Describe Image and Write from Dictation',
      'Timed computer mock reviews for exam readiness',
      'Focused error correction within a short preparation window',
    ],
    active: false,
  },
];

const ECI_ITEMS = [
  { num: '01', title: 'Customised Study Plan', desc: 'A plan built around your target 10–90 PTE score and current skill profile.' },
  { num: '02', title: 'Computer-based Practice', desc: 'Timed drills aligned with Pearson computer-delivered item workflows.' },
  { num: '03', title: 'Regular Assignments', desc: 'Daily speaking, summary and dictation practice to build consistency.' },
  { num: '04', title: 'Mock Tests with Feedback', desc: 'Simulated PTE mock evaluations with trainer review and improvement steps.' },
];

const LEARNING_MODES = [
  {
    id: 'classroom',
    iconKey: 'home',
    name: 'Classroom',
    desc: 'Small in-person batches at our Velachery, Chennai centre with direct trainer guidance.',
    bullets: ['Velachery classroom support', 'Peer speaking drills', 'Structured study guides'],
    btnText: 'Choose classroom',
    popular: false,
  },
  {
    id: 'live-online',
    iconKey: 'monitor',
    name: 'Live online',
    desc: 'Interactive live classes you can join from anywhere.',
    bullets: ['Join from home', 'Session recordings', 'Digital resources'],
    btnText: 'Choose live online',
    popular: true,
  },
  {
    id: 'one-to-one',
    iconKey: 'user',
    name: 'One-to-one',
    desc: 'Personalised coaching built around your schedule.',
    bullets: ['Flexible timing', 'Fully personalised', 'Faster progress'],
    btnText: 'Choose one-to-one',
    popular: false,
  },
];

const FORMAT_OPTIONS = ['Classroom', 'Live online', 'One-to-one'];

function ModeIcon({ iconKey }) {
  if (iconKey === 'home') return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  );
  if (iconKey === 'monitor') return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
      <line x1="8" y1="21" x2="16" y2="21"/>
      <line x1="12" y1="17" x2="12" y2="21"/>
    </svg>
  );
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>
  );
}

export default function PtePage() {
  // Sidebar Form State
  const [form, setForm] = useState({ name: '', email: '', phone: '', format: 'Classroom' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Dedicated Popup Modal Form State (Website Green Theme)
  const [modalData, setModalData] = useState(null);
  const [modalForm, setModalForm] = useState({ name: '', email: '', phone: '', format: 'Classroom' });
  const [modalErrors, setModalErrors] = useState({});
  const [modalLoading, setModalLoading] = useState(false);
  const [modalSubmitted, setModalSubmitted] = useState(false);

  // Rock-solid sticky sidebar pinning for desktop/laptop/monitor
  const contentWrapRef = useRef(null);
  const sidebarRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const container = contentWrapRef.current;
    const sidebar = sidebarRef.current;
    const card = cardRef.current;
    if (!container || !sidebar || !card) return;

    let rafId = 0;
    const TOP_OFFSET = 96;

    const updateSticky = () => {
      rafId = 0;
      if (window.innerWidth < 992) {
        card.style.position = '';
        card.style.top = '';
        card.style.left = '';
        card.style.width = '';
        card.style.bottom = '';
        return;
      }

      const containerRect = container.getBoundingClientRect();
      const sidebarRect = sidebar.getBoundingClientRect();
      const cardHeight = card.offsetHeight;

      // 1. Above sticky zone
      if (containerRect.top > TOP_OFFSET) {
        card.style.position = '';
        card.style.top = '';
        card.style.left = '';
        card.style.width = '';
        card.style.bottom = '';
        return;
      }

      // 2. Reached bottom of content column
      const stopPosition = containerRect.bottom - cardHeight - TOP_OFFSET;
      if (stopPosition <= 0) {
        card.style.position = 'absolute';
        card.style.top = 'auto';
        card.style.bottom = '0';
        card.style.left = '0';
        card.style.width = '100%';
        return;
      }

      // 3. Fixed while scrolling throughout content
      card.style.position = 'fixed';
      card.style.top = `${TOP_OFFSET}px`;
      card.style.left = `${sidebarRect.left}px`;
      card.style.width = `${sidebarRect.width}px`;
      card.style.bottom = '';
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateSticky);
      }
    };

    updateSticky();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (card) {
        card.style.position = '';
        card.style.top = '';
        card.style.left = '';
        card.style.width = '';
        card.style.bottom = '';
      }
    };
  }, []);

  const setField = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    setErrors(e => ({ ...e, [key]: '' }));
  };

  const setModalField = (key, val) => {
    setModalForm(f => ({ ...f, [key]: val }));
    setModalErrors(e => ({ ...e, [key]: '' }));
  };

  const validate = (f) => {
    const errs = {};
    const nameErr = getNameError(f.name);
    const emailErr = getEmailError(f.email);
    const phoneErr = getPhoneError(f.phone);
    if (nameErr) errs.name = nameErr;
    if (emailErr) errs.email = emailErr;
    if (phoneErr) errs.phone = phoneErr;
    return errs;
  };

  const handleSidebarSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await submitEnquiryForm({
        name: form.name,
        email: form.email,
        phone: form.phone,
        course: 'PTE Preparation',
        mode: form.format,
        leadSource: getLeadSource(),
        leadPlace: 'PTE Internal Page — Sidebar Book Free Demo',
      });
      setSubmitted(true);
      goToThankYou();
    } catch {
      setErrors({ submit: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    const errs = validate(modalForm);
    if (Object.keys(errs).length) { setModalErrors(errs); return; }
    setModalLoading(true);
    try {
      await submitEnquiryForm({
        name: modalForm.name,
        email: modalForm.email,
        phone: modalForm.phone,
        course: modalData?.course || 'PTE Preparation',
        mode: modalForm.format,
        leadSource: getLeadSource(),
        leadPlace: modalData?.leadPlace || 'PTE Internal Page — Popup Form',
      });
      setModalSubmitted(true);
      goToThankYou();
    } catch {
      setModalErrors({ submit: 'Something went wrong. Please try again.' });
    } finally {
      setModalLoading(false);
    }
  };

  const openHeroPrepModal = () => {
    setModalData({
      title: 'Start Your Preparation — PTE',
      sub: 'Get expert counseling and a tailored study plan',
      course: 'PTE Preparation',
      leadPlace: 'PTE Internal Page — Hero Start Preparation',
    });
    setModalForm({ name: '', email: '', phone: '', format: 'Classroom' });
    setModalErrors({});
    setModalSubmitted(false);
  };

  const openPlanModal = (plan) => {
    setModalData({
      title: `Enroll — ${plan.label}`,
      sub: `${plan.hours} Hours · Comprehensive PTE coaching`,
      course: `PTE — ${plan.label}`,
      leadPlace: `PTE Internal Page — Plan Enroll (${plan.label})`,
    });
    setModalForm({ name: '', email: '', phone: '', format: 'Classroom' });
    setModalErrors({});
    setModalSubmitted(false);
  };

  const openFormatModal = (mode) => {
    setModalData({
      title: `Enroll — ${mode.name} Format`,
      sub: mode.desc,
      course: `PTE — ${mode.name} Format`,
      leadPlace: `PTE Internal Page — Format Choose (${mode.name})`,
    });
    setModalForm({ name: '', email: '', phone: '', format: mode.name });
    setModalErrors({});
    setModalSubmitted(false);
  };

  const closeModal = () => {
    setModalData(null);
    setModalForm({ name: '', email: '', phone: '', format: 'Classroom' });
    setModalErrors({});
    setModalSubmitted(false);
  };

  return (
    <main
      className="ep-int-root"
      style={{
        '--ep-accent': ACCENT,
        '--ep-sidebar-border': SIDEBAR_BORDER,
        '--ep-sidebar-card-bg': SIDEBAR_CARD_BG,
      }}
    >

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="ep-int-hero-wrap">
        <div className="ep-int-hero-card" style={{ background: BG }}>
          <div className="ep-int-hero-content">
            <nav className="ep-int-breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="ep-int-breadcrumb-sep">/</span>
              <Link href="/study-abroad#english-proficiency">Test Prep</Link>
              <span className="ep-int-breadcrumb-sep">/</span>
              <span>PTE</span>
            </nav>
            <div className="ep-int-tag">
              <span className="ep-int-tag-text" style={{ color: ACCENT }}>PTE</span>
            </div>
            <h1 className="ep-int-hero-title">Achieve your target PTE score</h1>
            <p className="ep-int-hero-desc">Computer-based PTE Academic coaching in Velachery, Chennai and live online for study abroad and migration applicants, paired with transparent admissions guidance.</p>
            <div className="ep-int-cta-row">
              <button
                type="button"
                className="ep-int-btn-primary"
                onClick={openHeroPrepModal}
              >
                Start Your Preparation
              </button>
              <button
                type="button"
                className="ep-int-btn-secondary"
                onClick={() => document.getElementById('pte-sidebar-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
              >
                Book a Free Demo Class
              </button>
            </div>
          </div>
          <div className="ep-int-hero-img-wrap">
            <Image
              src="/images/study-abroad/study-abroadv2/english-proficiency/internal-pages/internal-PTE-image.webp"
              alt="PTE preparation student"
              fill
              priority
              sizes="(max-width:991px) 90vw, 572px"
              className="ep-int-hero-img"
            />
          </div>
        </div>
      </section>

      {/* ── CONTENT + SIDEBAR (Course Structures, ECI, Learning Modes in Left Col) ── */}
      <div className="ep-int-content-wrap" ref={contentWrapRef}>

        {/* LEFT COLUMN: Max-width 812px matching title width */}
        <div className="ep-int-main-col">

          {/* 1. About the test */}
          <div>
            <p className="ep-int-about-label">About the test</p>
            <h2 className="ep-int-about-title">What is PTE?</h2>
            <p className="ep-int-about-desc">
              PTE Academic (Pearson Test of English) is a computer-based test scored on the 10–90 scale across three
              timed parts: Speaking &amp; Writing, Reading, and Listening. Accepted by many universities in the UK,
              Australia, Canada, Ireland and New Zealand, it supports quick score reporting once you verify the exact
              score and visa-pathway requirements of your target country and university with our Velachery counselling desk.
            </p>

            <p className="ep-int-format-label">Test Format</p>
            <h3 className="ep-int-format-title">Sections at a glance</h3>
            <div className="ep-int-modules-grid">
              {MODULES.map(m => (
                <div key={m.num} className="ep-int-module-card">
                  <span className="ep-int-module-num">{m.num}</span>
                  <h4 className="ep-int-module-name">{m.name}</h4>
                  <p className="ep-int-module-desc">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Course Structure (from Legacy Study Abroad Page) */}
          <section className="ep-int-cs-wrap">
            <p className="ep-int-cs-label">PTE course structures</p>
            <h2 className="ep-int-cs-title">Flexible options. Expert guidance. Your success, our mission.</h2>
            <div className="ep-int-cs-grid">
              {PLANS.map((plan) => (
                <div
                  key={plan.label}
                  className={`ep-int-cs-card${plan.active ? ' ep-int-cs-card--active' : ''}`}
                  style={plan.active ? { background: ACTIVE_CARD_BG } : {}}
                >
                  <p className="ep-int-cs-card-label">{plan.label}</p>
                  <div className="ep-int-cs-hours-row">
                    <span className="ep-int-cs-hours-num">{plan.hours}</span>
                    <span className="ep-int-cs-hours-text">Hours</span>
                  </div>
                  <p className="ep-int-cs-card-desc">{plan.desc}</p>
                  <div className="ep-int-cs-divider" />
                  <ul className="ep-int-cs-list">
                    {plan.features.map((f, i) => (
                      <li key={i} className="ep-int-cs-list-item">
                        <span className="ep-int-cs-bullet" style={{ background: ACCENT }}>✓</span>
                        <span className="ep-int-cs-list-text">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    className="ep-int-cs-enroll-btn"
                    onClick={() => openPlanModal(plan)}
                  >
                    Enroll Now
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* 3. Every Course Includes */}
          <section className="ep-int-eci-wrap">
            <div className="ep-int-eci-box" style={{ background: ECI_BG }}>
              <p className="ep-int-eci-label">Every course includes</p>
              <div className="ep-int-eci-grid">
                {ECI_ITEMS.map(item => (
                  <div key={item.num} className="ep-int-eci-card">
                    <div className="ep-int-eci-icon" style={{ background: ACCENT }}>{item.num}</div>
                    <div className="ep-int-eci-text">
                      <p className="ep-int-eci-title">{item.title}</p>
                      <p className="ep-int-eci-desc">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Learning Modes */}
          <section className="ep-int-lm-wrap">
            <p className="ep-int-lm-label">Learning Modes</p>
            <h2 className="ep-int-lm-title">Choose your format</h2>
            <div className="ep-int-lm-grid">
              {LEARNING_MODES.map(mode => (
                <div
                  key={mode.name}
                  className={`ep-int-lm-card${mode.popular ? ' ep-int-lm-card--popular' : ''}`}
                >
                  {mode.popular && <span className="ep-int-lm-popular-badge">Most popular</span>}
                  <div className="ep-int-lm-icon" style={{ background: ACCENT }}>
                    <ModeIcon iconKey={mode.iconKey} />
                  </div>
                  <div className="ep-int-lm-body">
                    <p className="ep-int-lm-name">{mode.name}</p>
                    <p className="ep-int-lm-desc">{mode.desc}</p>
                    <ul className="ep-int-lm-bullets">
                      {mode.bullets.map((b, i) => (
                        <li key={i} className="ep-int-lm-bullet-item">
                          <span className="ep-int-lm-dot" style={{ background: ACCENT }} />
                          <span className="ep-int-lm-bullet-text">{b}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      className="ep-int-lm-choose-btn"
                      onClick={() => openFormatModal(mode)}
                    >
                      <span className="ep-int-lm-choose-text">{mode.btnText}</span>
                      <span className="ep-int-lm-choose-icon">↗</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: Sidebar Form (styled like user image) */}
        <aside className="ep-int-sidebar" id="pte-sidebar-form" ref={sidebarRef}>
          <div className="ep-int-sidebar-card" ref={cardRef}>
            <div className="ep-int-sidebar-inner">
              {submitted ? (
                <div className="ep-int-form-success">
                  <p className="ep-int-form-success-title">🎉 You&apos;re registered!</p>
                  <p className="ep-int-form-success-sub">Our team will contact you shortly with your demo class details.</p>
                </div>
              ) : (
                <form onSubmit={handleSidebarSubmit} noValidate>
                  <p className="ep-int-form-heading">Start PTE preparation</p>
                  <p className="ep-int-form-subheading">Get a free demo class and study plan.</p>
                  <div className="ep-int-field">
                    <label className="ep-int-label" htmlFor="pte-name">Full name</label>
                    <input
                      id="pte-name"
                      type="text"
                      className={`ep-int-input${errors.name ? ' error' : ''}`}
                      value={form.name}
                      onChange={e => setField('name', e.target.value)}
                      placeholder="Enter your name"
                    />
                    {errors.name && <span className="ep-int-field-error">{errors.name}</span>}
                  </div>
                  <div className="ep-int-field">
                    <label className="ep-int-label" htmlFor="pte-email">Email</label>
                    <input
                      id="pte-email"
                      type="email"
                      className={`ep-int-input${errors.email ? ' error' : ''}`}
                      value={form.email}
                      onChange={e => setField('email', e.target.value)}
                      placeholder="Enter your email"
                    />
                    {errors.email && <span className="ep-int-field-error">{errors.email}</span>}
                  </div>
                  <div className="ep-int-field">
                    <label className="ep-int-label" htmlFor="pte-phone">Phone</label>
                    <div className={`ep-int-phone-wrap${errors.phone ? ' error' : ''}`}>
                      <FormPhoneInput
                        name="phone"
                        value={form.phone}
                        onChange={val => setField('phone', val || '')}
                        defaultCountry="IN"
                        international={false}
                        withCountryCallingCode={false}
                        placeholder="Enter phone number"
                      />
                    </div>
                    {errors.phone && <span className="ep-int-field-error">{errors.phone}</span>}
                  </div>
                  <div className="ep-int-field">
                    <label className="ep-int-label" htmlFor="pte-format">Preferred format</label>
                    <div className="ep-int-select-wrap">
                      <select
                        id="pte-format"
                        className="ep-int-select"
                        value={form.format}
                        onChange={e => setField('format', e.target.value)}
                      >
                        {FORMAT_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                  </div>
                  {errors.submit && <span className="ep-int-field-error">{errors.submit}</span>}
                  <button type="submit" className="ep-int-submit-btn" disabled={loading}>
                    {loading ? 'Sending…' : 'Book Free Demo'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </aside>

      </div>

      {/* ── POPUP MODAL FORM (Website Green Theme) ── */}
      {modalData && (
        <div className="ep-int-plan-modal-overlay" onClick={e => { if (e.target === e.currentTarget) closeModal(); }}>
          <div className="ep-int-plan-modal">
            <div className="ep-int-plan-modal-header">
              <div>
                <h3 className="ep-int-plan-modal-title">{modalData.title}</h3>
                <p className="ep-int-plan-modal-sub">{modalData.sub}</p>
              </div>
              <button type="button" className="ep-int-plan-modal-close" onClick={closeModal} aria-label="Close modal">×</button>
            </div>

            {modalSubmitted ? (
              <div className="ep-int-form-success">
                <p className="ep-int-form-success-title">🎉 You&apos;re registered!</p>
                <p className="ep-int-form-success-sub">Our counseling team will contact you shortly with your details.</p>
              </div>
            ) : (
              <form onSubmit={handleModalSubmit} noValidate className="ep-int-modal-form">
                <div className="ep-int-modal-field">
                  <label className="ep-int-modal-label" htmlFor="m-pte-name">Full name</label>
                  <input
                    id="m-pte-name"
                    type="text"
                    className={`ep-int-modal-input${modalErrors.name ? ' error' : ''}`}
                    value={modalForm.name}
                    onChange={e => setModalField('name', e.target.value)}
                    placeholder="Enter your name"
                  />
                  {modalErrors.name && <span className="ep-int-field-error">{modalErrors.name}</span>}
                </div>

                <div className="ep-int-modal-field">
                  <label className="ep-int-modal-label" htmlFor="m-pte-email">Email</label>
                  <input
                    id="m-pte-email"
                    type="email"
                    className={`ep-int-modal-input${modalErrors.email ? ' error' : ''}`}
                    value={modalForm.email}
                    onChange={e => setModalField('email', e.target.value)}
                    placeholder="Enter your email"
                  />
                  {modalErrors.email && <span className="ep-int-field-error">{modalErrors.email}</span>}
                </div>

                <div className="ep-int-modal-field">
                  <label className="ep-int-modal-label" htmlFor="m-pte-phone">Phone</label>
                  <div className={`ep-int-modal-phone${modalErrors.phone ? ' error' : ''}`}>
                    <FormPhoneInput
                      name="m-phone"
                      value={modalForm.phone}
                      onChange={val => setModalField('phone', val || '')}
                      defaultCountry="IN"
                      international={false}
                      withCountryCallingCode={false}
                      placeholder="Enter phone number"
                    />
                  </div>
                  {modalErrors.phone && <span className="ep-int-field-error">{modalErrors.phone}</span>}
                </div>

                <div className="ep-int-modal-field">
                  <label className="ep-int-modal-label" htmlFor="m-pte-format">Preferred format</label>
                  <div className="ep-int-modal-select-wrap">
                    <select
                      id="m-pte-format"
                      className="ep-int-modal-select"
                      value={modalForm.format}
                      onChange={e => setModalField('format', e.target.value)}
                    >
                      {FORMAT_OPTIONS.map(o => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </div>
                </div>

                {modalErrors.submit && <span className="ep-int-field-error">{modalErrors.submit}</span>}

                <button type="submit" className="ep-int-modal-submit" disabled={modalLoading}>
                  {modalLoading ? 'Sending…' : 'Enroll Now'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
