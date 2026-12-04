"use client";

import { useRef, useState, type FormEvent } from "react";
import { CheckCircle2, Info, ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { BRAND_CONFIG } from "@/config/brand";
import {
  CONSTRUCTION_STAGES,
  PREFERRED_LANGUAGES,
  consultationFormSchema,
  type ConsultationFormValues,
} from "@/lib/validation";
import {
  getUtmParamsFromUrl,
  pushDataLayer,
  setAudienceFlag,
} from "@/lib/tracking";
import { buttonClasses } from "@/components/ui/Button";

type FieldErrors = Partial<Record<keyof ConsultationFormValues, string>>;

export function ConsultationForm() {
  const t = useTranslations("contact");
  const tCommon = useTranslations("common");

  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [city, setCity] = useState("");
  const [language, setLanguage] = useState<string>("English");
  const [stage, setStage] = useState<string>("Planning");
  const [question, setQuestion] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const formStartedRef = useRef(false);

  const handleFirstFocus = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    pushDataLayer("consultation_form_start", {
      page_path: "/contact",
      ...getUtmParamsFromUrl(),
    });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const parsed = consultationFormSchema.safeParse({
      fullName,
      mobile,
      city,
      language,
      stage,
      question,
      consent,
    });

    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ConsultationFormValues | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setAudienceFlag("CONSULT", false);
    pushDataLayer("consultation_request_submit", {
      stage: parsed.data.stage,
      language: parsed.data.language,
      ...getUtmParamsFromUrl(),
    });

    setSubmitted(true);
  };

  if (submitted) {
    const nextSteps = t.raw("nextSteps") as string[];
    return (
      <div
        role="status"
        aria-live="polite"
        className="border-2 border-brand-yellow bg-brand-surface p-6 sm:p-10"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-1 h-8 w-8 shrink-0 text-emerald-700"
            aria-hidden="true"
          />
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
              Demo Confirmation
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-brand-black sm:text-3xl">
              {t("successTitle")}
            </h2>
            <p className="mt-2 text-base text-brand-warm-grey">
              {t("successBody")}
            </p>
          </div>
        </div>

        <div className="mt-8 border border-brand-warm-border bg-brand-off-white p-6">
          <h3 className="text-base font-extrabold uppercase tracking-wider text-brand-black">
            {t("nextStepsTitle")}
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-brand-black/90 sm:text-base">
            {nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/guides"
            className={buttonClasses({ variant: "secondary" })}
          >
            Explore Home Building Guides
          </Link>
          <Link href="/faq" className={buttonClasses({ variant: "outline" })}>
            Read the FAQ
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-brand-warm-border bg-brand-surface p-6 sm:p-10"
    >
      <div className="border-b border-brand-warm-border pb-5">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-brand-warm-grey">
          Demo Enquiry Flow
        </p>
        <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-brand-black">
          UltraTech cement expert consultation — Demo Form
        </h2>
      </div>

      <div className="mt-7 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold uppercase tracking-wider text-brand-black"
          >
            Full name
          </label>
          <input
            id="contact-name"
            name="fullName"
            type="text"
            value={fullName}
            onFocus={handleFirstFocus}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? "err-name" : undefined}
            placeholder="e.g. Demo Builder"
            className="mt-2 block min-h-[48px] w-full rounded-md border border-brand-warm-border bg-brand-off-white px-3.5 text-base text-brand-black transition-colors focus:border-brand-black focus:bg-brand-surface"
          />
          {errors.fullName && (
            <p
              id="err-name"
              role="alert"
              className="mt-1.5 text-xs font-semibold text-red-700"
            >
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-mobile"
            className="block text-xs font-bold uppercase tracking-wider text-brand-black"
          >
            Mobile number (10-digit Indian)
          </label>
          <input
            id="contact-mobile"
            name="mobile"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            value={mobile}
            onFocus={handleFirstFocus}
            onChange={(e) => setMobile(e.target.value)}
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? "err-mobile" : undefined}
            placeholder="e.g. 9876543210"
            className="mt-2 block min-h-[48px] w-full rounded-md border border-brand-warm-border bg-brand-off-white px-3.5 text-base tabular-nums text-brand-black transition-colors focus:border-brand-black focus:bg-brand-surface"
          />
          {errors.mobile && (
            <p
              id="err-mobile"
              role="alert"
              className="mt-1.5 text-xs font-semibold text-red-700"
            >
              {errors.mobile}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-city"
            className="block text-xs font-bold uppercase tracking-wider text-brand-black"
          >
            City / Town
          </label>
          <input
            id="contact-city"
            name="city"
            type="text"
            value={city}
            onFocus={handleFirstFocus}
            onChange={(e) => setCity(e.target.value)}
            aria-invalid={Boolean(errors.city)}
            aria-describedby={errors.city ? "err-city" : undefined}
            placeholder="e.g. Nashik"
            className="mt-2 block min-h-[48px] w-full rounded-md border border-brand-warm-border bg-brand-off-white px-3.5 text-base text-brand-black transition-colors focus:border-brand-black focus:bg-brand-surface"
          />
          {errors.city && (
            <p
              id="err-city"
              role="alert"
              className="mt-1.5 text-xs font-semibold text-red-700"
            >
              {errors.city}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-language"
            className="block text-xs font-bold uppercase tracking-wider text-brand-black"
          >
            Preferred language
          </label>
          <select
            id="contact-language"
            name="language"
            value={language}
            onFocus={handleFirstFocus}
            onChange={(e) => setLanguage(e.target.value)}
            aria-invalid={Boolean(errors.language)}
            className="mt-2 block min-h-[48px] w-full rounded-md border border-brand-warm-border bg-brand-off-white px-3.5 text-base font-medium text-brand-black transition-colors focus:border-brand-black focus:bg-brand-surface"
          >
            {PREFERRED_LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="contact-stage"
            className="block text-xs font-bold uppercase tracking-wider text-brand-black"
          >
            Construction stage
          </label>
          <select
            id="contact-stage"
            name="stage"
            value={stage}
            onFocus={handleFirstFocus}
            onChange={(e) => setStage(e.target.value)}
            aria-invalid={Boolean(errors.stage)}
            className="mt-2 block min-h-[48px] w-full rounded-md border border-brand-warm-border bg-brand-off-white px-3.5 text-base font-medium text-brand-black transition-colors focus:border-brand-black focus:bg-brand-surface"
          >
            {CONSTRUCTION_STAGES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="contact-question"
              className="block text-xs font-bold uppercase tracking-wider text-brand-black"
            >
              Your question
            </label>
            <span className="text-xs font-semibold tabular-nums text-brand-warm-grey">
              {question.length}/500
            </span>
          </div>
          <textarea
            id="contact-question"
            name="question"
            rows={4}
            maxLength={500}
            value={question}
            onFocus={handleFirstFocus}
            onChange={(e) => setQuestion(e.target.value)}
            aria-invalid={Boolean(errors.question)}
            aria-describedby={errors.question ? "err-question" : undefined}
            placeholder="e.g. Which cement and curing schedule should I discuss with my engineer before pouring a G+1 roof slab?"
            className="mt-2 block w-full rounded-md border border-brand-warm-border bg-brand-off-white p-3.5 text-base text-brand-black transition-colors focus:border-brand-black focus:bg-brand-surface"
          />
          <div className="mt-1.5 h-1 w-full overflow-hidden bg-brand-concrete-grey" aria-hidden="true">
            <div
              className="h-full bg-brand-yellow transition-all duration-150"
              style={{ width: `${Math.min(100, (question.length / 500) * 100)}%` }}
            />
          </div>
          {errors.question && (
            <p
              id="err-question"
              role="alert"
              className="mt-1.5 text-xs font-semibold text-red-700"
            >
              {errors.question}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 border border-brand-warm-border bg-brand-off-white/60 p-4">
            <input
              id="contact-consent"
              name="consent"
              type="checkbox"
              checked={consent}
              onFocus={handleFirstFocus}
              onChange={(e) => setConsent(e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? "err-consent" : undefined}
              className="mt-0.5 h-5 w-5 rounded-sm border-brand-warm-border accent-brand-black"
            />
            <span className="text-sm leading-relaxed text-brand-black/90">
              I understand this is a student project demo and no personal data is
              collected or stored.
            </span>
          </label>
          {errors.consent && (
            <p
              id="err-consent"
              role="alert"
              className="mt-1.5 text-xs font-semibold text-red-700"
            >
              {errors.consent}
            </p>
          )}
        </div>
      </div>

      <div
        role="note"
        className="mt-7 flex items-start gap-3 border-l-4 border-brand-yellow bg-brand-concrete-grey/60 p-4 text-sm font-semibold text-brand-black"
      >
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-brand-black" aria-hidden="true" />
        <p>{BRAND_CONFIG.demoFormNotice}</p>
      </div>

      <div className="mt-6">
        <button
          type="submit"
          className={buttonClasses({
            variant: "primary",
            className: "w-full sm:w-auto",
          })}
        >
          <span>{tCommon("ctaPrimary")}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
