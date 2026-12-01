"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2, Lock } from "lucide-react";
import type { DivisionId, FormFieldConfig } from "@apex/content";

interface InquiryFormProps {
  readonly division: DivisionId;
  readonly fields: readonly FormFieldConfig[];
  readonly submitLabel: string;
  readonly formTitle: string;
  readonly formDescription: string;
  readonly initialDefaults?: Readonly<Record<string, string>> | undefined;
  readonly hiddenValues?: Readonly<Record<string, string>> | undefined;
  readonly privacyReminder: string;
}

interface ApiResult {
  readonly ok: boolean;
  readonly code?: string;
  readonly message: string;
  readonly fieldErrors?: Readonly<Record<string, string>>;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

export function InquiryForm({
  division,
  fields,
  submitLabel,
  formTitle,
  formDescription,
  initialDefaults,
  hiddenValues,
  privacyReminder,
}: InquiryFormProps) {
  const hasSteps = fields.some((f) => f.step === 2);
  const [step, setStep] = useState<1 | 2>(1);
  const [values, setValues] = useState<Record<string, string>>(() => ({
    ...(initialDefaults ?? {}),
  }));
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<ApiResult | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const visibleFields = hasSteps
    ? fields.filter((f) => (f.step ?? 1) === step)
    : fields;

  function validateFields(targetFields: readonly FormFieldConfig[]): Record<string, string> {
    const errors: Record<string, string> = {};
    for (const field of targetFields) {
      const val = (values[field.name] ?? "").trim();
      if (field.required && val.length === 0) {
        errors[field.name] = `${field.label} is required.`;
      } else if (field.type === "email" && val.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        errors[field.name] = "Please enter a valid email address.";
      }
    }
    return errors;
  }

  function handleNextStep() {
    const stepOneFields = fields.filter((f) => (f.step ?? 1) === 1);
    const errors = validateFields(stepOneFields);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setFieldErrors({});
    setStep(2);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const errors = validateFields(fields);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }

    setSubmitting(true);
    setFieldErrors({});
    setStatus(null);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...(hiddenValues ?? {}),
          ...values,
          companyWebsiteFax: honeypot,
        }),
      });
      const data = (await response.json()) as ApiResult;
      setStatus(data);

      if (data.fieldErrors) {
        setFieldErrors({ ...data.fieldErrors });
      }
      if (data.ok && typeof window !== "undefined" && typeof window.gtag === "function") {
        window.gtag("event", "generate_lead", {
          division,
          inquiry_type: hiddenValues?.requestType ?? "standard",
        });
      }
    } catch {
      setStatus({
        ok: false,
        message: "Unable to reach the inquiry service right now. Please retry shortly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="overflow-hidden rounded-[10px] border border-[#E2DDD2] bg-[#FFFFFF] shadow-[var(--shadow-card)]">
      <div
        className="h-[3px] w-full"
        style={{ backgroundColor: "var(--division-accent)" }}
      />
      <div className="p-6 sm:p-9">
        <div className="border-b border-[#E2DDD2] pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-medium text-[#0B1426]">{formTitle}</h2>
            {hasSteps && (
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span
                  className={`rounded-[6px] px-3 py-1 ${
                    step === 1
                      ? "bg-[#0B1426] text-[#FAF8F3]"
                      : "bg-[#FAF8F3] text-[#4A5468]"
                  }`}
                >
                  01 Details
                </span>
                <span
                  className={`rounded-[6px] px-3 py-1 ${
                    step === 2
                      ? "bg-[#0B1426] text-[#FAF8F3]"
                      : "bg-[#FAF8F3] text-[#4A5468]"
                  }`}
                >
                  02 Scope & Submit
                </span>
              </div>
            )}
          </div>
          <p className="mt-2.5 text-[0.95rem] text-[#4A5468]">{formDescription}</p>
        </div>

        {status && (
          <div
            role={status.ok ? "status" : "alert"}
            className={`mt-6 flex items-start gap-3 rounded-[8px] border p-4 text-sm ${
              status.ok
                ? "border-[#0F5C4D]/40 bg-[#0F5C4D]/5 text-[#0F5C4D]"
                : "border-[#9E2B25]/40 bg-[#9E2B25]/5 text-[#9E2B25]"
            }`}
          >
            {status.ok ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            ) : (
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            )}
            <div>
              <p className="font-semibold">
                {status.ok ? "Inquiry Received" : "Submission Not Completed"}
              </p>
              <p className="mt-1">{status.message}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
          <div className="sr-only" aria-hidden="true">
            <label htmlFor={`fax-${division}`}>Leave this field empty</label>
            <input
              id={`fax-${division}`}
              name="companyWebsiteFax"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {visibleFields.map((field) => {
              const val = values[field.name] ?? "";
              const err = fieldErrors[field.name];
              const id = `${division}-${field.name}`;
              const fullWidth = field.type === "textarea";

              return (
                <div key={field.name} className={fullWidth ? "sm:col-span-2" : ""}>
                  <label
                    htmlFor={id}
                    className="block text-xs font-semibold tracking-[0.08em] text-[#0B1426] uppercase"
                  >
                    {field.label}
                    {field.required && (
                      <span className="ml-1 text-[#9E2B25]" aria-hidden="true">
                        *
                      </span>
                    )}
                  </label>

                  {field.type === "select" ? (
                    <select
                      id={id}
                      name={field.name}
                      required={field.required}
                      aria-invalid={Boolean(err)}
                      aria-describedby={err ? `${id}-error` : undefined}
                      value={val}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                      }
                      className="mt-2 min-h-[48px] w-full rounded-[6px] border border-[#B8C0D0] bg-[#FAF8F3]/40 px-3.5 py-2.5 text-[0.95rem] text-[#1A2233] transition-colors focus:border-[#0B1426] focus:bg-[#FFFFFF] focus:outline-none"
                    >
                      <option value="">Select an option</option>
                      {(field.options ?? []).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  ) : field.type === "textarea" ? (
                    <textarea
                      id={id}
                      name={field.name}
                      rows={4}
                      required={field.required}
                      placeholder={field.placeholder}
                      aria-invalid={Boolean(err)}
                      aria-describedby={err ? `${id}-error` : undefined}
                      value={val}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                      }
                      className="mt-2 w-full rounded-[6px] border border-[#B8C0D0] bg-[#FAF8F3]/40 px-3.5 py-3 text-[0.95rem] text-[#1A2233] transition-colors focus:border-[#0B1426] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  ) : (
                    <input
                      id={id}
                      name={field.name}
                      type={field.type}
                      required={field.required}
                      placeholder={field.placeholder}
                      aria-invalid={Boolean(err)}
                      aria-describedby={err ? `${id}-error` : undefined}
                      value={val}
                      onChange={(e) =>
                        setValues((prev) => ({ ...prev, [field.name]: e.target.value }))
                      }
                      className="mt-2 min-h-[48px] w-full rounded-[6px] border border-[#B8C0D0] bg-[#FAF8F3]/40 px-3.5 py-2.5 text-[0.95rem] text-[#1A2233] transition-colors focus:border-[#0B1426] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  )}

                  {field.helperText && !err && (
                    <p className="mt-1.5 text-xs text-[#4A5468]">{field.helperText}</p>
                  )}
                  {err && (
                    <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-[#9E2B25]">
                      {err}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex items-start gap-2.5 rounded-[6px] border border-[#E2DDD2] bg-[#FAF8F3] p-4 text-xs leading-relaxed text-[#4A5468]">
            <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1426]" aria-hidden="true" />
            <span>{privacyReminder}</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E2DDD2] pt-5">
            {hasSteps && step === 2 ? (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[6px] border border-[#E2DDD2] bg-[#FAF8F3] px-5 py-2.5 text-sm font-semibold text-[#0B1426] hover:border-[#0B1426]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to Step 1
              </button>
            ) : (
              <span className="text-xs text-[#4A5468]">* Required fields</span>
            )}

            {hasSteps && step === 1 ? (
              <button
                type="button"
                onClick={handleNextStep}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[6px] bg-[var(--division-accent)] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-opacity hover:opacity-95"
              >
                Continue to Step 2
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[6px] bg-[#0B1426] px-7 py-3 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#12203A] disabled:opacity-60"
              >
                {submitting ? "Submitting..." : submitLabel}
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
