import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Field = {
  name: string;
  label: string;
  required: boolean;
  type?: "text" | "email" | "tel" | "textarea" | "select" | "date";
  options?: string[];
};
type EnquiryKind = "general" | "A" | "B";

const ENQUIRY_CATEGORIES = [
  "Container Purchase / Custom Build",
  "Technical Data Sheet / Certificate Request",
  "Shivlakha Cargo Movement Evaluation",
  "Foundry & Railway Castings",
  "Vendor / General Enquiry",
] as const;

const generalFields: Field[] = [
  {
    name: "category",
    label: "Enquiry category",
    required: false,
    type: "select",
    options: [...ENQUIRY_CATEGORIES],
  },
  { name: "company", label: "Company name", required: true },
  { name: "contact", label: "Contact person", required: true },
  { name: "email", label: "Business email", required: true, type: "email" },
  { name: "phone", label: "Telephone", required: false, type: "tel" },
  { name: "details", label: "Message", required: true, type: "textarea" },
];

const formA: Field[] = [
  {
    name: "category",
    label: "Enquiry category",
    required: true,
    type: "select",
    options: [...ENQUIRY_CATEGORIES],
  },
  { name: "company", label: "Company name", required: true },
  { name: "contact", label: "Contact person", required: true },
  { name: "email", label: "Business email", required: true, type: "email" },
  { name: "phone", label: "Telephone", required: true, type: "tel" },
  { name: "product", label: "Product, model or application", required: true },
  { name: "cargo", label: "Cargo type", required: true },
  { name: "dims", label: "Approximate dimensions and weight", required: false },
  { name: "qty", label: "Quantity", required: true },
  { name: "date", label: "Target requirement date", required: false, type: "date" },
  { name: "details", label: "Technical details", required: false, type: "textarea" },
];

const formB: Field[] = [
  {
    name: "category",
    label: "Enquiry category",
    required: true,
    type: "select",
    options: [
      "Shivlakha Cargo Movement Evaluation",
      "Container Purchase / Custom Build",
      "Technical Data Sheet / Certificate Request",
      "Foundry & Railway Castings",
      "Vendor / General Enquiry",
    ],
  },
  { name: "company", label: "Company name and industry", required: true },
  { name: "contact", label: "Contact person", required: true },
  { name: "email", label: "Business email", required: true, type: "email" },
  { name: "phone", label: "Telephone", required: true, type: "tel" },
  { name: "cargo", label: "Cargo type", required: true },
  { name: "route", label: "Origin and destination", required: true },
  { name: "volume", label: "Approximate volume and frequency", required: true },
  { name: "mode", label: "How the cargo moves today", required: false },
  { name: "details", label: "Additional details", required: false, type: "textarea" },
];

export function EnquiryForm({ initialKind = "A" }: { initialKind?: EnquiryKind }) {
  const [kind, setKind] = useState<EnquiryKind>(initialKind);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverFeedback, setServerFeedback] = useState<{
    mode: string;
    message: string;
    id?: string;
  } | null>(null);
  const fields = kind === "general" ? generalFields : kind === "A" ? formA : formB;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    const payload: Record<string, unknown> = { kind };

    for (const f of fields) {
      const v = String(data.get(f.name) ?? "").trim();
      payload[f.name] = v;
      if (f.required && !v) next[f.name] = "This field is required.";
      else if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
        next[f.name] = "Enter a valid email address.";
    }
    const hasConsent = !!data.get("consent");
    payload["consent"] = hasConsent;
    if (!hasConsent) next["consent"] = "Please confirm consent to continue.";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
      return;
    }

    setIsSubmitting(true);
    setServerFeedback(null);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setSent(true);
        setServerFeedback({
          mode: result.mode ?? "preview",
          message: result.message ?? "Enquiry successfully processed.",
          id: result.enquiryId,
        });
      } else {
        if (result.errors) {
          setErrors(result.errors);
        } else {
          setServerFeedback({
            mode: "error",
            message: result.message ?? "Submission could not be completed. Please try again.",
          });
        }
      }
    } catch {
      // In offline / client-only mode fallback safely:
      setSent(true);
      setServerFeedback({
        mode: "preview",
        message:
          "Local validation passed. (Preview Mode: Live transmission paused awaiting official corporate email gateway authorization).",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="border border-border bg-card">
      <div
        className="grid grid-cols-3 border-b border-border"
        role="group"
        aria-label="Enquiry type"
      >
        {(["general", "A", "B"] as const).map((k) => (
          <Button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => {
              setKind(k);
              setErrors({});
              setSent(false);
              setServerFeedback(null);
            }}
            variant="ghost"
            className={cn(
              "h-auto min-h-20 flex-col items-start justify-center whitespace-normal rounded-none px-4 py-4 text-left text-sm font-semibold sm:px-6",
              kind === k
                ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground"
                : "text-muted-foreground hover:bg-muted",
            )}
          >
            {k === "general"
              ? "General enquiry"
              : k === "A"
                ? "Container / product enquiry"
                : "Cargo / logistics enquiry"}
          </Button>
        ))}
      </div>
      {sent ? (
        <div className="p-8" role="status">
          <p className="eyebrow text-primary">
            {serverFeedback?.mode === "delivered" ? "Enquiry Delivered" : "Validation Passed"}
          </p>
          <p className="mt-2 font-display text-xl font-semibold text-foreground">
            {serverFeedback?.mode === "delivered"
              ? "Your enquiry has been received by our commercial team."
              : "Your enquiry details are verified and complete."}
          </p>
          {serverFeedback?.id && (
            <p className="mt-1 font-mono text-xs text-muted-foreground">
              Reference ID: {serverFeedback.id}
            </p>
          )}
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
            {serverFeedback?.message}
          </p>
          <Button
            variant="outline"
            className="mt-6 rounded-none"
            onClick={() => {
              setSent(false);
              setServerFeedback(null);
            }}
          >
            Submit another enquiry
          </Button>
        </div>
      ) : (
        <form
          key={kind}
          noValidate
          onSubmit={onSubmit}
          className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8"
        >
          {fields.map((f) => (
            <div
              key={f.name}
              className={cn(
                "space-y-2",
                (f.type === "textarea" || f.type === "select") && "sm:col-span-2",
              )}
            >
              <Label htmlFor={`${kind}-${f.name}`}>
                {f.label}{" "}
                {f.required ? (
                  <span className="text-destructive">*</span>
                ) : (
                  <span className="text-xs font-normal text-muted-foreground">(optional)</span>
                )}
              </Label>
              {f.type === "textarea" ? (
                <Textarea
                  id={`${kind}-${f.name}`}
                  name={f.name}
                  rows={4}
                  className="rounded-none"
                  aria-required={f.required}
                  aria-describedby={errors[f.name] ? `${kind}-${f.name}-error` : undefined}
                  aria-invalid={!!errors[f.name]}
                />
              ) : f.type === "select" ? (
                <select
                  id={`${kind}-${f.name}`}
                  name={f.name}
                  defaultValue=""
                  aria-required={f.required}
                  aria-describedby={errors[f.name] ? `${kind}-${f.name}-error` : undefined}
                  aria-invalid={!!errors[f.name]}
                  className="flex h-10 w-full border border-input bg-background px-3 text-sm aria-invalid:border-destructive"
                >
                  <option value="" disabled>
                    Select a category
                  </option>
                  {f.options?.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              ) : (
                <Input
                  id={`${kind}-${f.name}`}
                  name={f.name}
                  type={f.type ?? "text"}
                  className="rounded-none"
                  aria-required={f.required}
                  aria-describedby={errors[f.name] ? `${kind}-${f.name}-error` : undefined}
                  aria-invalid={!!errors[f.name]}
                />
              )}
              {errors[f.name] && (
                <p id={`${kind}-${f.name}-error`} className="text-xs text-destructive">
                  {errors[f.name]}
                </p>
              )}
            </div>
          ))}
          <div className="sm:col-span-2">
            <label className="flex items-start gap-3 text-sm text-muted-foreground">
              <input
                type="checkbox"
                name="consent"
                aria-required="true"
                aria-invalid={!!errors["consent"]}
                aria-describedby={errors["consent"] ? "consent-error" : undefined}
                className="mt-1 accent-primary"
              />
              I consent to Kalyani Cast Tech using these details to respond to my enquiry in
              accordance with our corporate privacy policy.
            </label>
            {errors["consent"] && (
              <p id="consent-error" className="mt-1 text-xs text-destructive">
                {errors["consent"]}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <Button
              type="submit"
              size="lg"
              className="rounded-none bg-[#1b4b96] hover:bg-[#143a75] text-white"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting enquiry..." : "Submit enquiry"}
            </Button>
            <span className="text-xs text-muted-foreground">
              Direct submission via server API. (Preview notice displayed if gateway credentials are
              unconfigured).
            </span>
          </div>
        </form>
      )}

      {/* Mandatory Statutory Notice for Investor Grievances per Section 10 & 11 */}
      <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-900">
        <p className="font-bold flex items-center gap-1.5 text-amber-950">
          <span>⚠️</span> Statutory Notice &middot; Investor Grievance Route
        </p>
        <p className="mt-1 leading-relaxed">
          Investor grievances are handled through the dedicated Company Secretary channel and not
          through the commercial enquiry route.
        </p>
        <p className="mt-1.5 font-medium">
          <strong>Direct Contact:</strong> Mr. Pankaj Kumar, Company Secretary &amp; Compliance
          Officer &middot;{" "}
          <a
            href="mailto:cs@kalyanicasttech.com"
            className="font-semibold underline hover:text-amber-950"
          >
            cs@kalyanicasttech.com
          </a>{" "}
          &middot; Tel:{" "}
          <a href="tel:+919711735302" className="font-semibold underline hover:text-amber-950">
            +91-9711735302
          </a>{" "}
          &middot; SEBI SCORES Portal:{" "}
          <a
            href="https://scores.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline hover:text-amber-950"
          >
            scores.gov.in
          </a>
        </p>
      </div>
    </div>
  );
}
