import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

type Field = { name: string; label: string; required: boolean; type?: "text" | "email" | "tel" | "textarea" | "select" | "date"; options?: string[] };
type EnquiryKind = "general" | "A" | "B";

const generalFields: Field[] = [
  { name: "contact", label: "Contact person", required: true },
  { name: "company", label: "Company name", required: true },
  { name: "email", label: "Business email", required: true, type: "email" },
  { name: "phone", label: "Telephone", required: false, type: "tel" },
  { name: "details", label: "Message", required: true, type: "textarea" },
];

const formA: Field[] = [
  { name: "category", label: "Enquiry category", required: true, type: "select", options: ["Standard container", "Specialised container", "Application-specific design", "Technical data sheet", "Other"] },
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
  { name: "category", label: "Enquiry category", required: true, type: "select", options: ["Domestic cargo", "EXIM cargo", "Logistics partnership", "Other"] },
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
  const fields = kind === "general" ? generalFields : kind === "A" ? formA : formB;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const next: Record<string, string> = {};
    for (const f of fields) {
      const v = String(data.get(f.name) ?? "").trim();
      if (f.required && !v) next[f.name] = "This field is required.";
      else if (f.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) next[f.name] = "Enter a valid email address.";
    }
    if (!data.get("consent")) next["consent"] = "Please confirm consent to continue.";
    setErrors(next);
    setSent(Object.keys(next).length === 0);
    if (Object.keys(next).length > 0) e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)?.focus();
  }

  return (
    <div className="border border-border bg-card">
      <div className="grid grid-cols-3 border-b border-border" role="group" aria-label="Enquiry type">
        {(["general", "A", "B"] as const).map((k) => (
          <Button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => { setKind(k); setErrors({}); setSent(false); }}
            variant="ghost"
            className={cn("h-auto min-h-20 flex-col items-start justify-center whitespace-normal rounded-none px-4 py-4 text-left text-sm font-semibold sm:px-6", kind === k ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground" : "text-muted-foreground hover:bg-muted")}
          >
            {k === "general" ? "General enquiry" : k === "A" ? "Container / product enquiry" : "Cargo / logistics enquiry"}
          </Button>
        ))}
      </div>
      {sent ? (
        <div className="p-8" role="status">
          <p className="eyebrow text-primary">Validation passed</p>
          <p className="mt-2 font-display text-xl font-semibold text-foreground">Your enquiry details are complete.</p>
          <p className="mt-2 text-sm text-muted-foreground">
            Preview only: this form is not yet connected to email or any enquiry system, so nothing has been sent.
          </p>
          <Button variant="outline" className="mt-6 rounded-none" onClick={() => setSent(false)}>Start again</Button>
        </div>
      ) : (
        <form key={kind} noValidate onSubmit={onSubmit} className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
          {fields.map((f) => (
            <div key={f.name} className={cn("space-y-2", (f.type === "textarea" || f.type === "select") && "sm:col-span-2")}>
              <Label htmlFor={`${kind}-${f.name}`}>
                {f.label} {f.required ? <span className="text-destructive">*</span> : <span className="text-xs font-normal text-muted-foreground">(optional)</span>}
              </Label>
              {f.type === "textarea" ? (
                <Textarea id={`${kind}-${f.name}`} name={f.name} rows={4} className="rounded-none" aria-required={f.required} aria-describedby={errors[f.name] ? `${kind}-${f.name}-error` : undefined} aria-invalid={!!errors[f.name]} />
              ) : f.type === "select" ? (
                <select id={`${kind}-${f.name}`} name={f.name} defaultValue="" aria-required={f.required} aria-describedby={errors[f.name] ? `${kind}-${f.name}-error` : undefined} aria-invalid={!!errors[f.name]} className="flex h-10 w-full border border-input bg-background px-3 text-sm aria-invalid:border-destructive">
                  <option value="" disabled>Select a category</option>
                  {f.options?.map((o) => <option key={o}>{o}</option>)}
                </select>
              ) : (
                <Input id={`${kind}-${f.name}`} name={f.name} type={f.type ?? "text"} className="rounded-none" aria-required={f.required} aria-describedby={errors[f.name] ? `${kind}-${f.name}-error` : undefined} aria-invalid={!!errors[f.name]} />
              )}
              {errors[f.name] && <p id={`${kind}-${f.name}-error`} className="text-xs text-destructive">{errors[f.name]}</p>}
            </div>
          ))}
          <div className="sm:col-span-2">
            <label className="flex items-start gap-3 text-sm text-muted-foreground">
              <input type="checkbox" name="consent" aria-required="true" aria-invalid={!!errors["consent"]} aria-describedby={errors["consent"] ? "consent-error" : undefined} className="mt-1 accent-primary" />
              I consent to Kalyani Cast Tech using these details to respond to my enquiry. [Approved privacy notice wording to be inserted.]
            </label>
            {errors["consent"] && <p id="consent-error" className="mt-1 text-xs text-destructive">{errors["consent"]}</p>}
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <Button type="submit" size="lg" className="rounded-none">Validate enquiry</Button>
            <span className="text-xs text-muted-foreground">Preview: submissions are validated but not sent.</span>
          </div>
        </form>
      )}
    </div>
  );
}
