"use client";

import React from "react";
import { Controller } from "react-hook-form";
import { FaRupeeSign, FaCalendarAlt, FaClock, FaChalkboardTeacher, FaPhoneAlt } from "react-icons/fa";
import { FormInput, FormSelect, FormButton } from "@/app/components/common/FormUI";
import { FormPhoneInput } from "@/app/components/common/FormPhoneInput";
import { Honeypot } from "@/app/components/common/Honeypot";
import { useTranslation } from "@/app/components/common/Translation";
import { useEnquiryForm } from "@/app/hooks/useEnquiryForm";
import { courseCallbackSchema } from "@/app/schemas/enquirySchema";
import { submitEnquiryForm } from "@/lib/api/api";
import { getLeadSource } from "@/app/utils/leadSource";
import { goToThankYou } from "@/lib/navigation/goToThankYou";
import { FORM_LABELS } from "@/lib/i18n/content/shell.mjs";
import { BRANCHES } from "@/lib/branchSeo.mjs";
import {
  formatBatchDate,
  formatFeeInr,
  getCourseOffering,
  getUpcomingBatchDates,
} from "@/lib/courseOfferings.mjs";
import "./CourseEnquiryPanel.css";

const LEAD_PLACE = "Course page — Fees & batch callback";

// Same values the course enquiry modal sends, so leads read the same in Zen.
const MODE_OPTIONS = [
  { value: "Offline", label: "Classroom" },
  { value: "Online", label: "Live online" },
  { value: "lets decide later", label: "Not sure yet" },
];

const classroomBranchNames = Object.values(BRANCHES)
  .filter((b) => b.services?.training)
  .map((b) => b.name);

function listToText(items) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} or ${items[items.length - 1]}`;
}

export default function CourseEnquiryPanel({
  courseName,
  seoSlug,
  duration,
  branch = null,
  thankYouUrl = "/thankyou",
}) {
  const { locale, t } = useTranslation();
  const offering = getCourseOffering(seoSlug);
  const fee = formatFeeInr(offering.feeInr);
  const upcoming = getUpcomingBatchDates(offering);
  const classroomText = branch
    ? `Classroom at ${branch.fullName}`
    : `Classroom at ${listToText(classroomBranchNames)}`;

  const {
    register,
    control,
    submitHandler,
    isSubmitting,
    formState: { errors },
  } = useEnquiryForm({
    schema: courseCallbackSchema,
    defaultValues: { name: "", email: "", phone: "", mode: "", honeypot: "" },
    onSubmitCallback: async (data, reset) => {
      const modeLabel =
        MODE_OPTIONS.find((m) => m.value === data.mode)?.label || data.mode;
      const result = await submitEnquiryForm({
        name: data.name.trim(),
        email: data.email.trim(),
        phone: data.phone,
        course: courseName,
        mode: data.mode,
        pin: "N/A",
        message: `[CALLBACK REQUEST] Wants fee details and the next batch date. Preferred mode: ${modeLabel}.`,
        ...getLeadSource(
          `${LEAD_PLACE} — Course enquiry form`,
          `${LEAD_PLACE} — Get fees & batch dates`,
          LEAD_PLACE
        ),
      });
      if (!result.success) throw new Error(result.message);
      reset();
      goToThankYou(thankYouUrl);
    },
  });

  // Validation messages are in English; other languages use the form's own.
  const errorText = (field) =>
    errors[field] && (FORM_LABELS[locale]?.[`${field}Error`] ?? errors[field].message);

  return (
    <section
      id="fees-and-batches"
      className="cep-section"
      aria-labelledby="cep-title"
    >
      <div className="cep-inner">
        <div className="cep-facts">
          <h2 id="cep-title" className="cep-title">
            {t("Fees, batches and enquiry")}
          </h2>
          <dl className="cep-fact-list">
            <div className="cep-fact">
              <dt><FaRupeeSign aria-hidden="true" /> {t("Course fee")}</dt>
              <dd>{fee || t("Fees on request")}</dd>
            </div>
            <div className="cep-fact">
              <dt><FaCalendarAlt aria-hidden="true" /> {t("Next batch")}</dt>
              <dd suppressHydrationWarning>
                {upcoming.length > 0
                  ? upcoming.slice(0, 2).map(formatBatchDate).join(" · ")
                  : t("Ask us for the next start date")}
              </dd>
            </div>
            {duration ? (
              <div className="cep-fact">
                <dt><FaClock aria-hidden="true" /> {t("Duration")}</dt>
                <dd>{t(duration)}</dd>
              </div>
            ) : null}
            <div className="cep-fact">
              <dt><FaChalkboardTeacher aria-hidden="true" /> {t("Mode")}</dt>
              <dd>{t(`${classroomText}, or live online`)}</dd>
            </div>
          </dl>
          <p className="cep-note">
            {fee
              ? t("Send your details and our team will contact you with batch timings and payment options.")
              : t("Send your details and our team will contact you with the fee, batch timings and payment options.")}
          </p>
          <a
            className="cep-call"
            href={`tel:${branch?.phoneHref || BRANCHES.velachery.phoneHref}`}
          >
            <FaPhoneAlt aria-hidden="true" /> {t("Prefer to talk now? Call")}{" "}
            {branch?.phoneDisplay || BRANCHES.velachery.phoneDisplay}
          </a>
        </div>

        <form className="cep-form" onSubmit={submitHandler} noValidate>
          <p className="cep-form-title">{t("Get fee details and batch dates")}</p>
          <Honeypot register={register} />
          <FormInput
            {...register("name")}
            label={t("Name")}
            autoComplete="name"
            placeholder={t("Your name")}
            error={errorText("name")}
            disabled={isSubmitting}
          />
          <Controller
            name="phone"
            control={control}
            render={({ field }) => (
              <FormPhoneInput
                {...field}
                label={t("Phone")}
                placeholder={t("Enter phone number")}
                error={errorText("phone")}
                disabled={isSubmitting}
              />
            )}
          />
          <FormInput
            {...register("email")}
            type="email"
            label={t("Email")}
            autoComplete="email"
            placeholder="you@example.com"
            error={errorText("email")}
            disabled={isSubmitting}
          />
          <FormSelect
            {...register("mode")}
            label={t("Preferred mode")}
            placeholder={t("Choose one")}
            options={MODE_OPTIONS.map((m) => ({ ...m, label: t(m.label) }))}
            error={errorText("mode")}
            disabled={isSubmitting}
          />
          <FormButton
            type="submit"
            variant="success"
            className="w-100 cep-submit"
            loading={isSubmitting}
          >
            {t("Get fees & batch dates")}
          </FormButton>
        </form>
      </div>
    </section>
  );
}
