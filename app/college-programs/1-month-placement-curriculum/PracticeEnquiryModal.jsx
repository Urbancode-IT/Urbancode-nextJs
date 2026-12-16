"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Swal from "sweetalert2";
import { submitEnquiryForm } from "@/lib/api/api";
import { goToThankYou } from "@/lib/navigation/goToThankYou";
import { getEmailError, getNameError, getPhoneError } from "@/app/utils/validationUtils";
import { getLeadSource } from "@/app/utils/leadSource";
import "./practice-enquiry.css";

const EMPTY_FORM = {
  institution: "",
  organizer: "",
  department: "",
  phone: "",
  email: "",
};

function normalizePhone(raw) {
  const value = String(raw || "").trim();
  if (!value) return "";
  if (value.startsWith("+")) return value.replace(/[\s()-]/g, "");
  const digits = value.replace(/\D/g, "");
  if (digits.length === 10) return `+91${digits}`;
  if (digits.length === 12 && digits.startsWith("91")) return `+${digits}`;
  if (digits.length === 11 && digits.startsWith("0")) return `+91${digits.slice(1)}`;
  return value;
}

function getInstitutionError(value, label) {
  const text = String(value || "").trim();
  if (!text) return `${label} is required.`;
  if (text.length < 2) return `${label} must be at least 2 characters.`;
  if (text.length > 120) return `${label} must be at most 120 characters.`;
  return null;
}

export default function PracticeEnquiryModal({ isOpen, onClose, pageTitle, leadPlace }) {
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [fit, setFit] = useState({ ready: false, scale: 1, width: 606, height: 834 });
  const cardRef = useRef(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;
    setForm(EMPTY_FORM);
    setErrors({});
    setStatus("");
    setLoading(false);
    setFit({ ready: false, scale: 1, width: 606, height: 834 });

    const html = document.documentElement;
    const previousHtmlOverflow = html.style.overflow;
    const previousBodyOverflow = document.body.style.overflow;
    html.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    html.classList.add("prac-enquiry-open");
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = previousHtmlOverflow;
      document.body.style.overflow = previousBodyOverflow;
      html.classList.remove("prac-enquiry-open");
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  useLayoutEffect(() => {
    if (!isOpen || !mounted) return undefined;

    const fitForm = () => {
      const card = cardRef.current;
      if (!card) return;
      const width = card.offsetWidth;
      const height = card.offsetHeight;
      if (!width || !height) return;
      const nextScale = Number(
        Math.max(
          0.42,
          Math.min(
            1,
            (document.documentElement.clientWidth - 24) / width,
            (document.documentElement.clientHeight - 24) / height,
          ),
        ).toFixed(3),
      );
      setFit((prev) => {
        if (prev.ready && prev.scale === nextScale && prev.width === width && prev.height === height) {
          return prev;
        }
        return { ready: true, scale: nextScale, width, height };
      });
    };

    fitForm();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(fitForm);
    if (observer && cardRef.current) observer.observe(cardRef.current);
    window.addEventListener("resize", fitForm);
    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", fitForm);
    };
  }, [isOpen, mounted, errors, status]);

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setStatus("");
  };

  const validate = () => {
    const nextErrors = {};
    const institutionError = getInstitutionError(form.institution, "Institution name");
    const organizerError = getNameError(form.organizer, "Organizer name");
    const departmentError = getInstitutionError(form.department, "Department name");
    const phoneError = getPhoneError(normalizePhone(form.phone));
    const emailError = getEmailError(form.email);

    if (institutionError) nextErrors.institution = institutionError;
    if (organizerError) nextErrors.organizer = organizerError;
    if (departmentError) nextErrors.department = departmentError;
    if (phoneError) nextErrors.phone = phoneError;
    if (emailError) nextErrors.email = emailError;

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setStatus("Sending your enquiry...");

    const phone = normalizePhone(form.phone);
    const place = String(leadPlace || pageTitle || "College Programs").trim();
    const payload = {
      name: form.organizer.trim(),
      email: form.email.trim(),
      phone,
      course: pageTitle || "1-Month Placement Training Curriculum",
      mode: "Not specified",
      pin: "N/A",
      message: [
        `Full question list request: ${pageTitle || "College Programs"}`,
        `Institution: ${form.institution.trim()}`,
        `Organizer: ${form.organizer.trim()}`,
        `Department: ${form.department.trim()}`,
      ].join("\n"),
      ...getLeadSource(
        `${place} — Full question list form`,
        `${place} — Submit`,
        place,
      ),
    };

    try {
      const result = await submitEnquiryForm(payload);
      if (!result?.success) {
        throw new Error(result?.message || "Failed to submit enquiry.");
      }

      await Swal.fire({
        title: "Success!",
        text: "Your enquiry has been submitted successfully.",
        icon: "success",
        confirmButtonColor: "#036c2d",
      });
      onClose();
      goToThankYou("/thankyou");
    } catch (error) {
      setStatus(error?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!mounted || !isOpen) return null;

  return createPortal(
    <div
      className="prac-enquiry-overlay"
      role="presentation"
      style={{ backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)" }}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="prac-enquiry-stage"
        style={
          fit.ready
            ? { width: fit.width * fit.scale, height: fit.height * fit.scale }
            : undefined
        }
      >
      <div
        ref={cardRef}
        className="prac-enquiry-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="prac-enquiry-title"
        style={
          fit.ready
            ? { transform: `scale(${fit.scale})`, transformOrigin: "top left" }
            : undefined
        }
      >
        <button type="button" className="prac-enquiry-close" onClick={onClose} aria-label="Close form">
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
            <path d="M2.2 2.2 11.8 11.8M11.8 2.2 2.2 11.8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        <p className="prac-enquiry-kicker">Contact Us</p>
        <h2 id="prac-enquiry-title">Get the full question list</h2>

        <form className="prac-enquiry-form" onSubmit={handleSubmit} noValidate>
          <label>
            Institution name
            <input
              type="text"
              name="institution"
              placeholder="Enter your Institution name"
              value={form.institution}
              onChange={(event) => updateField("institution", event.target.value)}
              autoComplete="organization"
              disabled={loading}
            />
            {errors.institution ? <small>{errors.institution}</small> : null}
          </label>

          <label>
            Organizer name
            <input
              type="text"
              name="organizer"
              placeholder="Enter organizer name"
              value={form.organizer}
              onChange={(event) => updateField("organizer", event.target.value)}
              autoComplete="name"
              disabled={loading}
            />
            {errors.organizer ? <small>{errors.organizer}</small> : null}
          </label>

          <label>
            Department name
            <input
              type="text"
              name="department"
              placeholder="Enter the department name"
              value={form.department}
              onChange={(event) => updateField("department", event.target.value)}
              disabled={loading}
            />
            {errors.department ? <small>{errors.department}</small> : null}
          </label>

          <label>
            Phone number
            <input
              type="tel"
              name="phone"
              placeholder="Phone number"
              value={form.phone}
              onChange={(event) => updateField("phone", event.target.value)}
              autoComplete="tel"
              inputMode="tel"
              disabled={loading}
            />
            {errors.phone ? <small>{errors.phone}</small> : null}
          </label>

          <label>
            Email ID
            <input
              type="email"
              name="email"
              placeholder="Email ID"
              value={form.email}
              onChange={(event) => updateField("email", event.target.value)}
              autoComplete="email"
              disabled={loading}
            />
            {errors.email ? <small>{errors.email}</small> : null}
          </label>

          {status ? <p className="prac-enquiry-status">{status}</p> : null}

          <button type="submit" className="prac-enquiry-submit" disabled={loading}>
            {loading ? "Sending..." : "Submit"}
          </button>
        </form>
      </div>
      </div>
    </div>,
    document.body,
  );
}
