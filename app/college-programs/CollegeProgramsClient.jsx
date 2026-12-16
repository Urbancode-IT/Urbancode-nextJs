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
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/poppins/400.css";
import "@fontsource/space-grotesk/700.css";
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

function ProgramCard({ program }) {
  const isLink = program.href?.startsWith("/");
  const isWide = program.size === "wide";
  const className = `cp-program-card cp-program-card--${program.size}`;
  const style = {
    "--cp-card-bg": program.color,
    "--cp-card-ink": program.ink || "#3b2766",
    "--cp-card-from": program.from || program.color,
    "--cp-card-to": program.to || program.color,
  };
  const durationParts = String(program.duration || "").match(/^(\d+)\s+(.+)$/);

  const inner = (
    <>
      {!isWide ? (
        <>
          <span className="cp-card-ring cp-card-ring--outer" aria-hidden="true" />
          <span className="cp-card-ring cp-card-ring--inner" aria-hidden="true" />
          <span className="cp-card-blob" aria-hidden="true" />
        </>
      ) : null}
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
        placeholder="Email"
        aria-label="Email"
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
          quality={90}
        />
        <div className="cp-hero-overlay" />
        <div className="cp-hero-content">
          <h1 className="cp-hero-title">
            <span className="cp-hero-line">Empowering students through</span>
            <span className="cp-hero-line">Industry-Ready skills</span>
          </h1>
          <p className="cp-hero-sub">
            <span className="cp-hero-sub-line">
              UrbanCode helps college students build practical skills through hands-on workshops, bootcamps, and
            </span>
            <span className="cp-hero-sub-line">
              industry-focused training programs designed around real-world learning.
            </span>
          </p>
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
              "--cp-card-from": placementBanner.from || placementBanner.color,
              "--cp-card-to": placementBanner.to || placementBanner.color,
            }}
          >
            <span className="cp-program-arrow cp-placement-top-arrow" aria-hidden="true">
              <ArrowIcon diagonal />
            </span>
            <div className="cp-placement-left">
              <DurationText value={placementBanner.duration} />
              <h3 className="cp-program-title">{placementBanner.title}</h3>
              {placementBanner.subtitle ? (
                <p className="cp-placement-sub">{placementBanner.subtitle}</p>
              ) : null}
            </div>
            <span className="cp-placement-actions">
              <span className="cp-placement-cta">{placementBanner.cta}</span>
              <span className="cp-placement-arrow" aria-hidden="true">
                <ArrowIcon diagonal />
              </span>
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
                      style={{ objectPosition: trainer.position || "center 12%" }}
                      sizes="(max-width: 640px) 580px, (max-width: 1100px) 720px, 640px"
                      quality={90}
                      priority
                    />
                  </div>
                  <div className="cp-trainer-glass">
                    <h3>{trainer.name}</h3>
                    <p>{trainer.role}</p>
                  </div>
                  {trainer.exp ? <span className="cp-trainer-exp">{trainer.exp}</span> : null}
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Training highlights — Figma Rectangle 4633 curve and folder cards */}
      <section className="cp-highlights" aria-label="Training highlights">
        <div className="cp-hl-fit">
          <div className="cp-hl-stage">
            <svg className="cp-hl-shape" viewBox="0 0 1744 963" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M0 73.8894C678.567 -25.3552 1060.89 -23.9017 1744 73.8894L1744 963C1058.68 871.769 677.336 870.378 0 963L0 73.8894Z"
                fill="rgba(221, 195, 249, 0.18)"
              />
            </svg>
            <h2>Training highlights</h2>
            <div className="cp-hl-list">
              {trainingHighlights.map((item) => (
                <article
                  key={item.step}
                  className="cp-hl-item"
                  style={{
                    "--hl-row-y": `${item.rowY}px`,
                    "--hl-folder-x": `${item.folderX}px`,
                    "--hl-folder-y": `${item.folderY}px`,
                    "--hl-icon-x": `${item.iconX}px`,
                    "--hl-icon-y": `${item.iconY}px`,
                    "--hl-title-x": `${item.titleX}px`,
                    "--hl-title-y": `${item.titleY}px`,
                    "--hl-title-w": `${item.titleW}px`,
                    "--hl-desc-x": `${item.descX}px`,
                    "--hl-desc-y": `${item.descY}px`,
                    "--hl-desc-w": `${item.descW}px`,
                    "--hl-title-color": item.titleColor,
                    "--cp-hl-color": item.color,
                    "--cp-hl-color-end": item.colorEnd,
                  }}
                >
                  <div className="cp-hl-band" />
                  <div className="cp-hl-folder-slot">
                    <div className="cp-hl-folder">
                      <div className="cp-hl-tab" />
                      <div className="cp-hl-folder-body">
                        <div className="cp-hl-folder-top">
                          <span className="cp-hl-step-label">STEP</span>
                          <span className="cp-hl-step-num">{item.step}</span>
                        </div>
                        <div className="cp-hl-progress">
                          <span className="cp-hl-pct">{item.progress}%</span>
                          <div className="cp-hl-bar" aria-hidden="true">
                            <span style={{ width: item.fill }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="cp-hl-copy">
                    <img
                      className="cp-hl-icon"
                      src={`/images/college-programs/highlights/${item.icon}.svg`}
                      alt=""
                      width={39}
                      height={39}
                    />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cp-contact" id="college-contact">
        <div className="cp-contact-stage">
          <div className="cp-contact-panel">
            <div className="cp-contact-visual">
              <Image
                src="/images/college-programs/figma-contact.jpg"
                alt="Students in a classroom"
                fill
                className="cp-contact-photo"
                sizes="(max-width: 900px) 100vw, 513px"
                quality={90}
                priority
              />
              <div className="cp-contact-visual-fade" aria-hidden="true" />
            </div>
            <h2 className="cp-contact-headline">
              <span>Let us train</span>
              your students .
            </h2>
            <div className="cp-contact-right">
              <h2>Contact us now !</h2>
              <CollegeContactForm />
            </div>
          </div>
        </div>
      </section>

      <footer className="cp-footer">
        <div className="cp-footer-top">
          <div>
            <Image
              src="/images/home/logo.png"
              alt="Urbancode"
              width={172}
              height={38}
              className="cp-footer-logo"
            />
            <div className="cp-footer-socials">
              <a href="https://x.com/urbancode_edutech" target="_blank" rel="noopener noreferrer" aria-label="Urbancode on X">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.727-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="https://www.facebook.com/profile.php?id=61563183054002" target="_blank" rel="noopener noreferrer" aria-label="Urbancode on Facebook">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" />
                </svg>
              </a>
              <a href="https://www.instagram.com/urbancode_edutech/" target="_blank" rel="noopener noreferrer" aria-label="Urbancode on Instagram">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <rect x="4" y="4" width="16" height="16" rx="5" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="12" cy="12" r="3.5" stroke="currentColor" strokeWidth="1.8" />
                  <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/urbanc0de" target="_blank" rel="noopener noreferrer" aria-label="Urbancode on LinkedIn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.5 9H4V20h2.5V9zM5.2 4C4.3 4 3.6 4.7 3.6 5.6S4.3 7.2 5.2 7.2 6.8 6.5 6.8 5.6 6.1 4 5.2 4zM20 20h-2.5v-5.6c0-1.6-.6-2.6-2-2.6-1 0-1.6.7-1.9 1.4-.1.2-.1.6-.1.9V20H11V9h2.4v1.5c.4-.7 1.3-1.8 3.2-1.8 2.3 0 4 1.5 4 4.8V20z" />
                </svg>
              </a>
            </div>
          </div>
          <div>
            <p className="cp-footer-tagline">
              We design powerful digital experiences. From responsive websites to intuitive mobile apps, we turn your ideas into products that grow your business.
            </p>
            <Link href="/courses-categories" className="cp-footer-cta">
              Explore Our Services
            </Link>
          </div>
        </div>
        <div className="cp-footer-bottom">
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          <p>© 2026 Urbancode. All rights reserved.</p>
          <Link href="/privacy-policy">Privacy Policy</Link>
        </div>
      </footer>
    </div>
  );
}
