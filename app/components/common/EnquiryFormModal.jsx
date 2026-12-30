'use client';
import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { goToThankYou } from "@/lib/navigation/goToThankYou";
import { FormPhoneInput } from "@/app/components/common/FormPhoneInput";
import { motion, AnimatePresence } from "framer-motion";
import Swal from 'sweetalert2';
import { submitEnquiryForm } from "@/lib/api/api";
import { courseOptionLabel, normalizeCourses } from "@/lib/api/externalCourses";
import { fetchClientCourses } from "@/lib/api/fetchClientCourses";
import { resolveCrmCourseName } from "@/lib/api/resolveCrmCourse";
import { getKidsCourseLabel, getKidsCrmCourse } from "@/lib/data/kidsCourses";
import { getEmailError, getNameError, getPhoneError, isGibberish } from "@/app/utils/validationUtils";
import { getLeadSource } from "@/app/utils/leadSource";
import { splitLocale } from "@/lib/i18n/locales.mjs";
import { FORM_LABELS } from "@/lib/i18n/content/shell.mjs";
import "./EnquiryForm.css";

const BROCHURE_REQUEST_TIMEOUT = 120000;

const EnquiryFormModal = ({ 
  isOpen, 
  onClose, 
  courseName, 
  onSuccess, 
  downloadUrls, 
  dynamicDownloads, 
  extraOptions = [], 
  isSelectMode = false, 
  isDemoMode = false, 
  isBrochureMode = false,
  isJoinMode = false,
  batchInfo = null,
  customTitle = null,
  eventInfo = null,
  useExternalCourses = true,
  useCourseEnquiryApi = false,
  isKidsMode = false,
  hideMode = false,
  leadPlace = "",
  thankYouUrl = "/thankyou",
}) => {
  // Text in the page's language. Submitted values stay in English.
  const labels = FORM_LABELS[splitLocale(usePathname()).locale];
  const t = (key, english) => labels?.[key] || english;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    pin: "",
    course: isSelectMode ? "" : (courseName || ""),
    message: "",
    mode: "",
    preferredDate: "",
    preferredTime: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [dynamicCourseOptions, setDynamicCourseOptions] = useState([]);
  const [coursesReady, setCoursesReady] = useState(!useExternalCourses);

  // Fetch Zen CRM courses for the dropdown (skip for study-abroad / static lists)
  React.useEffect(() => {
    if (!useExternalCourses) return;

    const fetchCourses = async () => {
      try {
        const mappedCourses = await fetchClientCourses();
        if (mappedCourses.length > 0) {
          setDynamicCourseOptions(mappedCourses);
        }
      } catch (err) {
        console.error("Failed to fetch courses:", err);
      } finally {
        setCoursesReady(true);
      }
    };
    fetchCourses();
  }, [useExternalCourses]);

  const apiCourseNames = dynamicCourseOptions.map((c) =>
    typeof c === "string" ? c : c.course_name
  );
  const normalizeOption = (opt) => {
    if (typeof opt === "string") {
      return { course_id: opt, course_name: opt, crmCourse: opt, course_type: "" };
    }
    return {
      course_id: opt.course_id || opt.course_name,
      course_name: opt.course_name,
      crmCourse: opt.crmCourse || opt.course_name,
      course_type: opt.course_type || "",
    };
  };

  const selectCourseOptions = isKidsMode
    ? extraOptions.map(normalizeOption)
    : ((useExternalCourses && dynamicCourseOptions.length > 0)
      ? dynamicCourseOptions
      : extraOptions.map(normalizeOption));
  const visibleSelectOptions = (useExternalCourses && !coursesReady) ? [] : selectCourseOptions;
  const showCourseSelect = isSelectMode;
  const useZenCourseIds = showCourseSelect && useExternalCourses && !isKidsMode && coursesReady && dynamicCourseOptions.length > 0;
  const hasPresetCourse = Boolean(courseName) && !isSelectMode && !isJoinMode;
  const prevOpenRef = React.useRef(false);

  const sendBrochureEmail = async (payload) => {
    const controller = new AbortController();
    const timeoutId = setTimeout(
      () => controller.abort(new Error("Curriculum email timed out. Please try again.")),
      BROCHURE_REQUEST_TIMEOUT
    );

    try {
      const response = await fetch("/api/send-email/send-curriculum", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.message || "Failed to send curriculum email.");
      }

      return result;
    } catch (error) {
      if (error?.name === "AbortError") {
        throw new Error("Curriculum email timed out. Please try again.");
      }
      throw error;
    } finally {
      clearTimeout(timeoutId);
    }
  };

  React.useEffect(() => {
    if (isOpen && !prevOpenRef.current) {
      setFormData({
        name: "",
        email: "",
        phone: "",
        pin: "",
        course: isSelectMode ? "" : (courseName || ""),
        message: "",
        mode: "",
        preferredDate: "",
        preferredTime: "",
      });
      setErrors({});
      setStatus({ type: "", message: "" });
    }
    prevOpenRef.current = isOpen;
  }, [isOpen]);

  React.useEffect(() => {
    if (!isOpen || isSelectMode || !courseName) return;
    setFormData((prev) => (prev.course === courseName ? prev : { ...prev, course: courseName }));
  }, [isOpen, courseName, isSelectMode]);

  // Pre-fill select-mode course once Zen options load (do not wipe a choice the user already made).
  React.useEffect(() => {
    if (!isOpen || !isSelectMode || !courseName) return;

    const options = (useExternalCourses && dynamicCourseOptions.length > 0 && !isKidsMode)
      ? dynamicCourseOptions
      : extraOptions.map(normalizeOption);

    if (!options.length) return;

    const matched = options.find(
      (opt) => opt.course_name.toLowerCase() === courseName.toLowerCase()
    );
    const resolved = isKidsMode
      ? (matched?.crmCourse || getKidsCrmCourse(courseName, options))
      : useZenCourseIds
        ? (matched?.course_id || "")
        : (matched?.course_name || resolveCrmCourseName(courseName, options));

    if (!resolved) return;

    setFormData((prev) => {
      if (prev.course) return prev;
      if (prev.course === resolved) return prev;
      return { ...prev, course: resolved };
    });
  }, [
    isOpen,
    courseName,
    isSelectMode,
    isKidsMode,
    useExternalCourses,
    dynamicCourseOptions,
    extraOptions,
    useZenCourseIds,
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Restrict pin to digits only
    if (name === "pin") {
      const digitsOnly = value.replace(/\D/g, "");
      setFormData({ ...formData, [name]: digitsOnly });
    } else {
      setFormData({ ...formData, [name]: value });
    }
    setErrors({ ...errors, [name]: "" });
    setStatus({ type: "", message: "" });
  };

  const handlePhoneChange = (phoneValue) => {
    setFormData({ ...formData, phone: phoneValue || "" });
    setErrors({ ...errors, phone: "" });
    setStatus({ type: "", message: "" });
  };

  const validateForm = () => {
    const newErrors = {};
    const nameError = getNameError(formData.name);
    const emailError = getEmailError(formData.email);
    const phoneError = getPhoneError(formData.phone);

    if (nameError) newErrors.name = t("nameError", nameError);
    if (emailError) newErrors.email = t("emailError", emailError);
    if (phoneError) newErrors.phone = t("phoneError", phoneError);
    
    // PIN validation
    if (formData.pin && !/^\d{6}$/.test(formData.pin.trim())) {
      newErrors.pin = t("pinError", "PIN must be 6 digits.");
    }
    
    // Course validation
    if (!isJoinMode && !formData.course) {
      newErrors.course = t("courseError", "Please select a course.");
    }
    
    // Mode validation
    if (!isJoinMode && !hideMode && !formData.mode) {
      newErrors.mode = t("modeError", "Please select a mode.");
    }
    
    // Demo mode specific validations
    if (isDemoMode) {
      if (!formData.preferredDate) {
        newErrors.preferredDate = t("dateError", "Date is required.");
      }
      if (!formData.preferredTime) {
        newErrors.preferredTime = t("timeError", "Time is required.");
      }
    }

    if (formData.message && isGibberish(formData.message)) {
      newErrors.message = t("messageError", "Please enter a valid message.");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const buildEnquiryMessage = () => {
    if (isJoinMode) {
      return `[JOIN REQUEST] Request to join ${courseName}${batchInfo ? ` (${batchInfo.name} - ${batchInfo.schedule})` : ""} batch.`;
    }
    if (isDemoMode) {
      return `[DEMO REQUEST] Date: ${formData.preferredDate}, Time: ${formData.preferredTime}. Msg: ${formData.message}`;
    }
    if (isKidsMode && formData.course) {
      const label = getKidsCourseLabel(formData.course, selectCourseOptions);
      const prefix = `[Kids Enquiry - ${label}]`;
      return formData.message?.trim() ? `${prefix} ${formData.message.trim()}` : prefix;
    }
    return formData.message;
  };

  const getSelectedCourseOption = () => {
    if (!formData.course) return null;
    if (useZenCourseIds) {
      return dynamicCourseOptions.find((opt) => opt.course_id === formData.course) || null;
    }
    return selectCourseOptions.find(
      (opt) =>
        opt.course_id === formData.course
        || opt.course_name === formData.course
        || opt.crmCourse === formData.course
    ) || null;
  };

  const getCourseDisplayName = () => {
    const selected = getSelectedCourseOption();
    if (selected) return courseOptionLabel(selected);
    return formData.course;
  };

  const getEnrollmentCourse = () => {
    if (isKidsMode) {
      return { course: formData.course, course_id: "" };
    }

    if (isJoinMode) {
      const name = courseName || formData.course;
      return { course: name, course_id: "" };
    }

    // Zen dropdown selection — send exact CRM course_id + name
    const selected = getSelectedCourseOption();
    if (selected?.course_id && useZenCourseIds) {
      return {
        course: selected.course_name || formData.course,
        course_id: selected.course_id,
      };
    }

    // Preset / brochure / free-text — keep website title; server maps to Zen
    return {
      course: formData.course || courseName || "",
      course_id: "",
    };
  };

  const getResolvedCourseName = () => getEnrollmentCourse().course;

  const leadSourceFields = () => {
    const formLabel = isKidsMode
      ? "Kids course form"
      : isBrochureMode
        ? "Download brochure form"
        : isDemoMode
          ? "Book a demo form"
          : isJoinMode
            ? "Join class form"
            : "Course enquiry form";
    const buttonLabel = isJoinMode ? "Join Class" : "Submit";
    const place = String(leadPlace || "").trim();
    return getLeadSource(
      place ? `${place} — ${formLabel}` : formLabel,
      place ? `${place} — ${buttonLabel}` : buttonLabel,
      place,
    );
  };

  const buildSubmitPayload = (resolvedCourse, messageOverride) => {
    const enrollment = getEnrollmentCourse();
    return {
      name: formData.name.trim(),
      email: formData.email.trim(),
      phone: formData.phone,
      course: resolvedCourse || enrollment.course,
      ...(enrollment.course_id ? { course_id: enrollment.course_id } : {}),
      mode: isJoinMode ? "Not specified" : formData.mode,
      pin: formData.pin || "N/A",
      message: messageOverride ?? buildEnquiryMessage(),
      ...leadSourceFields(),
      ...(isKidsMode ? { card_type: "Training Only" } : {}),
    };
  };

  const submitViaCourseApi = async () => {
    if (isBrochureMode) {
      const brochureUrl = downloadUrls?.length > 0 ? downloadUrls[0] : "";
      const resolvedCourse = getResolvedCourseName();
      const brochurePayload = {
        name: formData.name,
        email: formData.email,
        course: formData.course,
        brochureUrl,
      };
      const enquiryPayload = buildSubmitPayload(
        resolvedCourse,
        `[BROCHURE DOWNLOAD] Student downloaded the ${getKidsCourseLabel(formData.course, selectCourseOptions) || formData.course} curriculum/brochure.`
      );

      const [emailResult, enquiryResult] = await Promise.all([
        sendBrochureEmail(brochurePayload),
        submitEnquiryForm(enquiryPayload),
      ]);

      if (!emailResult?.success) {
        throw new Error(emailResult?.message || "The curriculum email could not be sent.");
      }
      if (!enquiryResult?.success) {
        throw new Error(enquiryResult?.message || "The Zen enquiry card could not be created.");
      }

      Swal.fire({
        title: t('brochureSuccessTitle', 'Curriculum Sent!'),
        text: t('brochureSuccessText', `The curriculum for ${getCourseDisplayName()} was sent to ${formData.email}. Please check your inbox and download the attached PDF.`),
        icon: 'success',
        confirmButtonColor: '#036c2d',
        background: '#ffffff',
        color: '#2C3E50',
        iconColor: '#17944d',
      });
      setStatus({ type: "success", message: "Curriculum sent to your email." });
      return;
    }

    const resolvedCourse = getResolvedCourseName();
    const result = await submitEnquiryForm(buildSubmitPayload(resolvedCourse));

    if (!result.success) {
      throw new Error(result.message || "Failed to submit enquiry.");
    }

    if (isJoinMode) {
      Swal.fire({
        title: t('joinSuccessTitle', 'Request Sent!'),
        text: t('joinSuccessText', 'Your request has been sent to the trainer. You will be able to join the class once the trainer approves it.'),
        icon: 'success',
        confirmButtonColor: '#28a745',
      });
      return;
    }

    Swal.fire({
      title: t('successTitle', 'Success!'),
      text: t('successText', 'Your enquiry has been submitted successfully.'),
      icon: 'success',
      confirmButtonColor: '#036c2d',
    });
    setStatus({ type: "success", message: t("successText", "Success! Redirecting...") });
  };

  const submitViaLegacyFlow = async () => {
    const scriptURL = "https://script.google.com/macros/s/AKfycbyqhIsaZZb1mvkcRtxrquaDboujLLpts-q5s1ed1JIRiuzt5l76OHeFxuTZPzRWxqh_/exec";

    const payload = {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      course: formData.course,
      message: buildEnquiryMessage(),
    };

    if (isBrochureMode) {
      const brochureUrl = downloadUrls?.length > 0 ? downloadUrls[0] : "";

      const emailPromise = sendBrochureEmail({
        name: formData.name,
        email: formData.email,
        course: formData.course,
        brochureUrl,
      });
      const enquiryPromise = fetch("/api/send-email/course-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          course: formData.course,
          mode: formData.mode || "Not specified",
          pin: formData.pin || "N/A",
          message: `[BROCHURE DOWNLOAD] Student downloaded the ${formData.course} curriculum/brochure.`,
          ...leadSourceFields(),
        }),
      });

      const [emailResult, enquiryResponse] = await Promise.all([emailPromise, enquiryPromise]);
      if (!emailResult?.success) {
        throw new Error(emailResult?.message || "The curriculum email could not be sent.");
      }
      if (!enquiryResponse.ok) {
        const errorResponse = await enquiryResponse.json().catch(() => ({}));
        throw new Error(errorResponse.message || "The Zen enquiry card could not be created.");
      }

      Swal.fire({
        title: t('brochureSuccessTitle', 'Curriculum Sent!'),
        text: t('brochureSuccessText', `The curriculum for ${getCourseDisplayName()} was sent to ${formData.email}. Please check your inbox and download the attached PDF.`),
        icon: 'success',
        confirmButtonColor: '#036c2d',
        background: '#ffffff',
        color: '#2C3E50',
        iconColor: '#17944d',
      });
      setStatus({ type: "success", message: "Curriculum sent to your email." });
      return;
    }

    const response = await fetch(scriptURL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      mode: "no-cors",
    });

    if (!response.ok && response.type !== 'opaque') {
      throw new Error("Failed to submit form");
    }

    if (isJoinMode) {
      await fetch("/api/send-email/course-enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          course: formData.course || courseName,
          mode: "Not specified",
          pin: formData.pin || "N/A",
          message: `[JOIN REQUEST] ${formData.name} wants to join the ${courseName} class.${batchInfo ? ` Batch: ${batchInfo.name} — ${batchInfo.schedule}` : ""}`,
          ...leadSourceFields(),
        }),
      }).catch((err) => console.warn("Admin join notification failed:", err));

      Swal.fire({
        title: t('joinSuccessTitle', 'Request Sent!'),
        text: t('joinSuccessText', 'Your request has been sent to the trainer. You will be able to join the class once the trainer approves it.'),
        icon: 'success',
        confirmButtonColor: '#28a745',
      });
      return;
    }

    const enrollment = getEnrollmentCourse();
    const enquiryResponse = await fetch("/api/send-email/course-enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        course: enrollment.course,
        ...(enrollment.course_id ? { course_id: enrollment.course_id } : {}),
        mode: formData.mode,
        pin: formData.pin,
        message: buildEnquiryMessage(),
        ...leadSourceFields(),
      }),
    });

    if (!enquiryResponse.ok) {
      const errRes = await enquiryResponse.json().catch(() => ({}));
      throw new Error(errRes.message || "Failed to submit enquiry.");
    }

    Swal.fire({
      title: t('successTitle', 'Success!'),
      text: t('successText', 'Your enquiry has been submitted successfully.'),
      icon: 'success',
      confirmButtonColor: '#036c2d',
    });
    setStatus({ type: "success", message: t("successText", "Success! Redirecting...") });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setStatus({
      type: "loading",
      message: isJoinMode
        ? t("submitting", "Sending your request...")
        : isBrochureMode
          ? t("brochureSending", "Sending curriculum to your email. Large PDFs can take up to a minute...")
          : t("submitting", "Sending your enquiry..."),
    });

    try {
      if (useCourseEnquiryApi) {
        await submitViaCourseApi();
      } else {
        await submitViaLegacyFlow();
      }

      if (onSuccess) onSuccess();

      setTimeout(() => {
        onClose();
        if (!isBrochureMode && !isJoinMode) {
          goToThankYou(thankYouUrl);
        }
      }, 1200);
    } catch (error) {
      console.error("Enquiry Form Error:", error);
      const isAbort =
        error?.name === "AbortError" ||
        /aborted without reason|timed out/i.test(String(error?.message || ""));
      setStatus({
        type: "error",
        message: isAbort
          ? t("failure", "Request timed out while sending the brochure. Please try again.")
          : t("failure", error.message || "Something went wrong. Please try again."),
      });
    } finally {
      setLoading(false);
    }
  };

  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="enquiry-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="enquiry-modal"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          >
            <div className="enquiry-header">
              <div>
                <h3>
                  {customTitle
                    ? customTitle
                    : (isJoinMode
                      ? t("joinTitle", "Join Class")
                      : (isBrochureMode ? t("brochureTitle", "Get Course Brochure") : (isDemoMode ? t("demoTitle", "Book a Demo Session") : t("title", "Enquire Today")))
                    )
                  }
                </h3>
                {eventInfo ? <p className="enquiry-event-info">{eventInfo}</p> : null}
              </div>
              <button className="close-btn" onClick={onClose}>×</button>
            </div>

            <AnimatePresence mode="wait">
                <motion.form 
                  key="enquiry-form"
                  onSubmit={handleSubmit} 
                  className="container"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="row g-3">
                    {/* Inputs */}
                    <div className="col-md-6">
                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        placeholder={t("namePlaceholder", "Enter your name")}
                        value={formData.name}
                        onChange={handleChange}
                        required
                        minLength="3"
                        maxLength="100"
                        disabled={loading}
                      />
                      {errors.name && <small className="text-danger">{errors.name}</small>}
                    </div>

                    <div className="col-md-6">
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        placeholder={t("emailPlaceholder", "Enter your email")}
                        value={formData.email}
                        onChange={handleChange}
                        required
                        maxLength="255"
                        disabled={loading}
                      />
                      {errors.email && <small className="text-danger">{errors.email}</small>}
                    </div>

                    <div className="col-md-6">
                        <FormPhoneInput
                          value={formData.phone}
                          onChange={handlePhoneChange}
                          error={errors.phone}
                          disabled={loading}
                          name="phone"
                        />
                    </div>

                    {!isJoinMode && (
                      <div className="col-md-6">
                        <input
                          type="text"
                          className="form-control"
                          name="pin"
                          placeholder={t("pinPlaceholder", "Enter your pin code (6 digits)")}
                          value={formData.pin}
                          onChange={handleChange}
                          inputMode="numeric"
                          maxLength="6"
                          pattern="^\d{6}$"
                          disabled={loading}
                        />
                        {errors.pin && <small className="text-danger">{errors.pin}</small>}
                      </div>
                    )}

                    {!isJoinMode && (
                      <>
                        <div className={hideMode ? "col-12" : "col-md-6"}>
                          {hasPresetCourse ? (
                            <input
                              type="text"
                              className="form-control"
                              name="course"
                              value={formData.course}
                              readOnly
                              disabled={loading}
                              aria-readonly="true"
                            />
                          ) : showCourseSelect ? (
                            <select
                              className="form-select"
                              name="course"
                              value={formData.course}
                              onChange={handleChange}
                              disabled={loading || (useExternalCourses && !coursesReady)}
                            >
                              <option value="">
                                {useExternalCourses && !coursesReady
                                  ? t("loadingCourses", "Loading courses...")
                                  : (isKidsMode ? "Select Kids Course" : t("chooseCourse", "Choose Course"))}
                              </option>
                              {visibleSelectOptions.map((opt, i) => (
                                <option
                                  key={opt.course_id || i}
                                  value={
                                    useZenCourseIds
                                      ? opt.course_id
                                      : (isKidsMode ? (opt.crmCourse || opt.course_name) : opt.course_name)
                                  }
                                >
                                  {isKidsMode ? opt.course_name : courseOptionLabel(opt)}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <>
                              <input
                                list="courses"
                                className="form-control"
                                name="course"
                                value={formData.course}
                                onChange={handleChange}
                                placeholder="Select or type your course"
                              />
                              <datalist id="courses">
                                {extraOptions.map((opt, i) => <option key={i} value={opt} />)}
                                {apiCourseNames.map((opt, i) => <option key={`dyn-${i}`} value={opt} />)}
                              </datalist>
                            </>
                          )}
                          {errors.course && <small className="text-danger">{errors.course}</small>}
                        </div>

                        {!hideMode && (
                          <div className="col-md-6">
                            <select
                              className="form-select"
                              name="mode"
                              value={formData.mode}
                              onChange={handleChange}
                            >
                              <option value="">{t("mode", "Mode")}</option>
                              <option value="Online">{t("modeOnline", "Online")}</option>
                              <option value="Offline">{t("modeOffline", "Offline")}</option>
                              <option value="lets decide later">{t("modeLater", "Let's decide later")}</option>
                            </select>
                            {errors.mode && <small className="text-danger">{errors.mode}</small>}
                          </div>
                        )}
                      </>
                    )}

                    {isDemoMode && (
                      <>
                        <div className="col-md-6">
                          <label className="form-label small text-muted mb-1">{t("dateLabel", "Preferred Date")}</label>
                          <input
                            type="date"
                            className="form-control"
                            name="preferredDate"
                            min={new Date().toISOString().split('T')[0]}
                            value={formData.preferredDate}
                            onChange={handleChange}
                          />
                          {errors.preferredDate && <small className="text-danger">{errors.preferredDate}</small>}
                        </div>
                        <div className="col-md-6">
                        <label className="form-label small text-muted mb-1">{t("timeLabel", "Preferred Time")}</label>
                          <select
                            className="form-select"
                            name="preferredTime"
                            value={formData.preferredTime}
                            onChange={handleChange}
                          >
                            <option value="">{t("chooseTime", "Choose Time Slot")}</option>
                            <option value="Morning (10 AM - 1 PM)">{t("timeMorning", "Morning (10 AM - 1 PM)")}</option>
                            <option value="Afternoon (2 PM - 5 PM)">{t("timeAfternoon", "Afternoon (2 PM - 5 PM)")}</option>
                            <option value="Evening (6 PM - 9 PM)">{t("timeEvening", "Evening (6 PM - 9 PM)")}</option>
                          </select>
                          {errors.preferredTime && <small className="text-danger">{errors.preferredTime}</small>}
                        </div>
                      </>
                    )}

                    {!isJoinMode && (
                      <div className="col-12">
                        <textarea
                          className={`form-control ${errors.message ? "is-invalid" : ""}`}
                          name="message"
                          rows="4"
                          placeholder={t("messagePlaceholder", "Any specific requirements?")}
                          value={formData.message}
                          onChange={handleChange}
                        ></textarea>
                        {errors.message && <small className="text-danger">{errors.message}</small>}
                      </div>
                    )}

                    {/* ✅ Status Message (only for non-success states) */}
                    {status.message && status.type !== "success" && (
                      <div className={`status-message ${status.type}`}>
                        {status.message}
                      </div>
                    )}

                    <div className="col-12 text-center mt-3">
                      <button
                        type="submit"
                        className="btn btn-success px-5 py-2 rounded-pill submit-btn"
                        disabled={loading}
                      >
                        {loading ? (
                          <span className="spinner-border spinner-border-sm me-2"></span>
                        ) : null}
                        {loading ? t("submitting", "Sending...") : (isJoinMode ? t("joinTitle", "Join Class") : t("submit", "Submit"))}
                      </button>
                    </div>
                  </div>
                </motion.form>
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (!mounted || typeof window === "undefined") return null;
  return createPortal(modalContent, document.body);
};

export default EnquiryFormModal;
