"use client";

import Image from "next/image";
import Link from "next/link";
import { Honeypot } from "@/app/components/common/Honeypot";
import { useEnquiryForm } from "@/app/hooks/useEnquiryForm";
import { sendContactMessage } from "@/lib/api/api";
import { goToThankYou } from "@/lib/navigation/goToThankYou";
import { getLeadSource } from "@/app/utils/leadSource";
import { z } from "zod";
import { nameSchema, emailSchema, phoneSchema } from "@/app/schemas/enquirySchema";
import {
  collegeHero,
  programsIntro,
  programs,
  placementBanner,
  trainers,
  trainingHighlights,
} from "./data";
import "./college-programs.css";

const collegeContactSchema = z.object({
  institutionName: z
    .string()
    .min(2, "Institution name is required")
    .max(120, "Too long"),
  organizerName: nameSchema,
  departmentName: z
    .string()
    .min(2, "Department name is required")
    .max(80, "Too long"),
  phone: phoneSchema,
  email: emailSchema,
  honeypot: z.string().max(0).optional(),
});

function ArrowIcon({ diagonal = false }) {
  if (diagonal) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M7 17L17 7M17 7H9M17 7v8"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h14M13 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function DurationText({ value }) {
  const match = String(value || "").match(/^(\d+)\s+(.+)$/);
  if (!match) {
    return <p className="cp-program-duration">{value}</p>;
  }
  return (
    <p className="cp-program-duration">
      <span className="cp-program-duration-num">{match[1]}</span>
      <span className="cp-program-duration-unit">{match[2]}</span>
    </p>
  );
}

function CheckIcon() {
  return (
    <span className="cp-program-check" aria-hidden="true">
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
        <path
          d="M5 12.5l4.5 4.5L19 7"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

function HighlightIcon({ type }) {
  if (type === "code") {
    return <span className="cp-hl-glyph">&lt;/&gt;</span>;
  }
  if (type === "chip") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="7" y="7" width="10" height="10" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M9 3v4M15 3v4M9 17v4M15 17v4M3 9h4M3 15h4M17 9h4M17 15h4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (type === "interview") {
    return (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 6h12a2 2 0 012 2v6a2 2 0 01-2 2H9l-5 4V8a2 2 0 012-2z"
          stroke="currentColor"
          strokeWidth="1.8"
        />
        <path
          d="M9 11l1.5 1.5L14 9"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </svg>
  );
}

function ProgramCard({ program }) {
  const isLink = program.href?.startsWith("/");
  const isWide = program.size === "wide";
  const className = `cp-program-card cp-program-card--${program.size}`;
  const style = {
    "--cp-card-bg": program.color,
    "--cp-card-ink": program.ink || "#3b2766",
  };
  const durationParts = String(program.duration || "").match(/^(\d+)\s+(.+)$/);

  const inner = (
    <>
      <div className="cp-program-card-top">
        {program.tag ? <span className="cp-program-tag">{program.tag}</span> : <span />}
        <span className="cp-program-arrow" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M7 17L17 7M17 7H9M17 7v8"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
      {durationParts ? (
        <p className="cp-program-duration" data-card-ui="v2">
          <span className="cp-program-duration-num">{durationParts[1]}</span>
          <span className="cp-program-duration-unit">{durationParts[2]}</span>
        </p>
      ) : (
        <p className="cp-program-duration" data-card-ui="v2">
          {program.duration}
        </p>
      )}
      <h3 className="cp-program-title">{program.title}</h3>
      {program.description ? (
        <p className="cp-program-desc">{program.description}</p>
      ) : null}
      {!isWide && program.bullets?.length > 0 ? (
        <ul className="cp-program-bullets">
          {program.bullets.map((b) => (
            <li key={b}>
              <span className="cp-program-check" aria-hidden="true">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 12.5l4.5 4.5L19 7"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </>
  );

  if (isLink) {
    return (
      <Link href={program.href} className={className} style={style}>
        {inner}
      </Link>
    );
  }

  return (
    <a href={program.href} className={className} style={style}>
      {inner}
    </a>
  );
}

function CollegeContactForm() {
  const {
    register,
    submitHandler,
    isSubmitting,
    formState: { errors },
  } = useEnquiryForm({
    schema: collegeContactSchema,
    defaultValues: {
      institutionName: "",
      organizerName: "",
      departmentName: "",
      phone: "",
      email: "",
      honeypot: "",
    },
    onSubmitCallback: async (data, reset) => {
      const message = [
        "College Program enquiry",
        `Institution: ${data.institutionName}`,
        `Organizer: ${data.organizerName}`,
        `Department: ${data.departmentName}`,
        data.email ? `Email: ${data.email}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      const result = await sendContactMessage({
        name: data.organizerName,
        email: data.email,
        phone: data.phone,
        interest: "College Programs",
        message,
        leadSource: getLeadSource(),
        leadPlace: "College Programs — Contact form",
      });

      if (!result.success) {
        throw new Error(result.message || "Failed to submit");
      }

      reset();
      goToThankYou("/thankyou");
    },
  });

  return (
    <form className="cp-contact-form" onSubmit={submitHandler} noValidate>
      <Honeypot register={register} />
      <label className="cp-sr-only" htmlFor="cp-institution">
        Institution name
      </label>
      <input
        id="cp-institution"
        className="cp-contact-input"
        placeholder="Enter your Institution name"
        {...register("institutionName")}
      />
      {errors.institutionName && (
        <span className="cp-field-error">{errors.institutionName.message}</span>
      )}

      <label className="cp-sr-only" htmlFor="cp-organizer">
        Organizer name
      </label>
      <input
        id="cp-organizer"
        className="cp-contact-input"
        placeholder="Enter organizer name"
        {...register("organizerName")}
      />
      {errors.organizerName && (
        <span className="cp-field-error">{errors.organizerName.message}</span>
      )}

      <label className="cp-sr-only" htmlFor="cp-department">
        Department name
      </label>
      <input
        id="cp-department"
        className="cp-contact-input"
        placeholder="Enter the department name"
        {...register("departmentName")}
      />
      {errors.departmentName && (
        <span className="cp-field-error">{errors.departmentName.message}</span>
      )}

      <label className="cp-sr-only" htmlFor="cp-phone">
        Phone number
      </label>
      <input
        id="cp-phone"
        className="cp-contact-input"
        placeholder="Phone number"
        {...register("phone")}
      />
      {errors.phone && (
        <span className="cp-field-error">{errors.phone.message}</span>
      )}

      <label className="cp-sr-only" htmlFor="cp-email">
        Email
      </label>
      <input
        id="cp-email"
        type="email"
        className="cp-contact-input"
        placeholder=" "
        {...register("email")}
      />
      {errors.email && (
        <span className="cp-field-error">{errors.email.message}</span>
      )}

      <div className="cp-contact-actions">
        <button type="submit" className="cp-contact-submit" disabled={isSubmitting}>
          Submit
          <span className="cp-contact-submit-icon" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12h14M13 5l7 7-7 7"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </button>
      </div>
      <p className="cp-contact-legal">
        By submitting, you agree to be contacted by UrbanCode Training &amp; Solutions
        regarding your program request.
      </p>
    </form>
  );
}

export default function CollegeProgramsClient() {
  const tall = programs.filter((p) => p.size === "tall");
  const wide = programs.filter((p) => p.size === "wide");

  return (
    <div className="cp-page">
      <section className="cp-hero">
        <Image
          src="/images/college-programs/campus-hero.png"
          alt="College campus"
          fill
          priority
          className="cp-hero-img"
          sizes="100vw"
        />
        <div className="cp-hero-overlay" />
        <div className="cp-hero-content">
          <h1 className="cp-hero-title">
            <span className="cp-hero-line">Empowering students through</span>
            <span className="cp-hero-line">Industry-Ready skills</span>
          </h1>
          <p className="cp-hero-sub">{collegeHero.subtitle}</p>
        </div>
      </section>

      <section className="cp-programs" id="programs">
        <div className="cp-container">
          <div className="cp-programs-head">
            <h2>{programsIntro.title}</h2>
            <p>{programsIntro.subtitle}</p>
          </div>

          <div className="cp-programs-tall">
            {tall.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>

          <div className="cp-programs-wide">
            {wide.map((program) => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>

          <a
            href={placementBanner.href}
            className="cp-placement-banner"
            style={{
              "--cp-card-bg": placementBanner.color,
              "--cp-card-ink": placementBanner.ink || "#164a5c",
            }}
          >
            <div className="cp-placement-left">
              <DurationText value={placementBanner.duration} />
              <h3 className="cp-program-title">{placementBanner.title}</h3>
              {placementBanner.subtitle ? (
                <p className="cp-placement-sub">{placementBanner.subtitle}</p>
              ) : null}
            </div>
            <span className="cp-placement-cta">
              {placementBanner.cta}
              <ArrowIcon diagonal />
            </span>
          </a>
        </div>
      </section>

      <section className="cp-trainers" aria-label="Meet our trainers">
        <div className="cp-container">
          <div className="cp-trainers-panel">
            <h2>Meet our trainers</h2>
            <div className="cp-trainers-grid">
              {trainers.map((trainer, index) => (
                <article
                  className={`cp-trainer-card${index === 0 ? " is-accent" : ""}`}
                  key={`${trainer.name}-${index}`}
                >
                  <div className="cp-trainer-photo-wrap">
                    <Image
                      src={trainer.image}
                      alt={trainer.name}
                      fill
                      className="cp-trainer-photo"
                      sizes="(max-width: 640px) 45vw, (max-width: 1100px) 30vw, 240px"
                      priority={index < 2}
                    />
                  </div>
                  <div className="cp-trainer-meta">
                    <div className="cp-trainer-glass">
                      <h3>{trainer.name}</h3>
                      <p>{trainer.role}</p>
                    </div>
                    <span className="cp-trainer-exp">{trainer.exp}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Training highlights — live HTML matching Figma frame */}
      <section className="cp-highlights" aria-label="Training highlights">
        <div className="cp-hl-curve cp-hl-curve--top" aria-hidden="true">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0 120 C360 10 1080 10 1440 120 L1440 120 L0 120 Z" fill="#f4eefb" />
          </svg>
        </div>
        <div className="cp-container">
          <div className="cp-highlights-panel">
            <h2>Training highlights</h2>
            <div className="cp-highlights-stack">
              {trainingHighlights.map((item) => (
                <article
                  key={item.step}
                  className="cp-hl-row"
                  style={{
                    "--cp-hl-color": item.color,
                    "--cp-hl-title": item.titleColor,
                    "--cp-hl-shift": `${item.offset || 0}px`,
                  }}
                >
                  <div className="cp-hl-folder">
                    <svg
                      className="cp-hl-folder-shape"
                      viewBox="0 0 176 132"
                      fill="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient
                          id={`cp-hl-grad-${item.step}`}
                          x1="8%"
                          y1="0%"
                          x2="92%"
                          y2="100%"
                        >
                          <stop offset="0%" style={{ stopColor: item.color, stopOpacity: 1 }} />
                          <stop offset="52%" style={{ stopColor: item.color, stopOpacity: 1 }} />
                          <stop offset="100%" style={{ stopColor: item.color, stopOpacity: 0.86 }} />
                        </linearGradient>
                      </defs>
                      {/* Tab + concave fillet into body (Figma folder) */}
                      <path
                        fill={`url(#cp-hl-grad-${item.step})`}
                        d="M16 28
                           H52
                           C58 28 61 30 63 34
                           L71 48
                           C73 52 77 54 83 54
                           H160
                           C168 54 172 58 172 66
                           V118
                           C172 126 168 130 160 130
                           H16
                           C8 130 4 126 4 118
                           V36
                           C4 30 8 28 16 28
                           Z"
                      />
                    </svg>
                    <div className="cp-hl-folder-body">
                      <div className="cp-hl-folder-top">
                        <span className="cp-hl-step-label">STEP</span>
                        <span className="cp-hl-step-num">{item.step}</span>
                      </div>
                      <div className="cp-hl-progress">
                        <span className="cp-hl-pct">{item.progress}%</span>
                        <div className="cp-hl-bar" aria-hidden="true">
                          <span style={{ width: `${item.progress}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="cp-hl-copy">
                    <div className="cp-hl-title-row">
                      <span className="cp-hl-icon">
                        <HighlightIcon type={item.icon} />
                      </span>
                      <h3>{item.title}</h3>
                    </div>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
        <div className="cp-hl-curve cp-hl-curve--bottom" aria-hidden="true">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path d="M0 0 C360 110 1080 110 1440 0 L1440 120 L0 120 Z" fill="#ffffff" />
          </svg>
        </div>
      </section>

      <section className="cp-contact" id="college-contact">
        <div className="cp-container">
          <div className="cp-contact-panel">
            <div className="cp-contact-visual">
              <Image
                src="/images/college-programs/contact-students.png"
                alt="Students in a classroom"
                fill
                className="cp-contact-photo"
                sizes="(max-width: 900px) 100vw, 700px"
              />
              <div className="cp-contact-visual-fade" aria-hidden="true" />
              <h2 className="cp-contact-headline">
                <span>Let us train</span>
                <br />
                your students.
              </h2>
            </div>
            <div className="cp-contact-right">
              <h2>Contact us now !</h2>
              <CollegeContactForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
