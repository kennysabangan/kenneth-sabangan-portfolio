"use client";

import { ArrowLeft, ChevronDown, Mail, X } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { inquiryTypes, site, type InquiryType } from "@/config/site";
import { CopyButton } from "./copy-button";
import { Sheet } from "./sheet";
import { buttonPrimary, buttonSecondary, icon, iconButton } from "./ui";

type Fields = { name: string; email: string; type: InquiryType | ""; brief: string };
type Errors = Partial<Record<keyof Fields, string>>;

const empty: Fields = { name: "", email: "", type: "", brief: "" };
const order = ["name", "email", "type", "brief"] as const;

const InquiryContext = createContext<(type?: InquiryType) => void>(() => {});

function validate(f: Fields): Errors {
  const errors: Errors = {};
  if (!f.name.trim()) errors.name = "Enter your name.";
  if (!f.email.trim()) errors.email = "Enter your email address.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) errors.email = "Enter a valid email, such as name@company.com.";
  if (!f.type) errors.type = "Choose a project type.";
  if (!f.brief.trim()) errors.brief = "Add a sentence or two about the project.";
  return errors;
}

function buildBrief(f: Fields) {
  return `Name: ${f.name.trim()}\nEmail: ${f.email.trim()}\nProject type: ${f.type}\n\n${f.brief.trim()}`;
}

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"form" | "ready">("form");
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const readyRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (step === "ready") readyRef.current?.focus();
  }, [step]);

  function openInquiry(type?: InquiryType) {
    setStep("form");
    setErrors({});
    if (type) setFields((f) => ({ ...f, type }));
    setOpen(true);
  }

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    const next = { ...fields, [key]: value };
    setFields(next);
    // Once an error is showing, clear it as soon as the field becomes valid.
    if (errors[key]) setErrors((e) => ({ ...e, [key]: validate(next)[key] }));
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    const found = validate(fields);
    setErrors(found);
    const first = order.find((k) => found[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#inquiry-${first}`)?.focus();
      return;
    }
    setStep("ready");
  }

  const brief = buildBrief(fields);
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Project inquiry: ${fields.type}`,
  )}&body=${encodeURIComponent(brief)}`;

  const control = (key: keyof Fields) => ({
    id: `inquiry-${key}`,
    name: key,
    "aria-required": true,
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `inquiry-${key}-error` : undefined,
    className: `w-full rounded-md border bg-canvas px-3 text-base text-ink transition-colors placeholder:text-muted ${
      errors[key] ? "border-danger" : "border-line-strong hover:border-muted"
    }`,
  });

  return (
    <InquiryContext value={openInquiry}>
      {children}
      <Sheet open={open} onClose={() => setOpen(false)} label="Project inquiry">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line pr-2 pl-5 sm:pl-6">
          <p className="text-sm font-medium">Project inquiry</p>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close project inquiry" className={iconButton}>
            <X {...icon} size={18} />
          </button>
        </div>

        {step === "form" ? (
          <form ref={formRef} noValidate onSubmit={submit} className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
              <h2 className="text-2xl leading-8 font-semibold tracking-[-0.02em]">Tell me about your project</h2>
              <p className="mt-2 text-[15px] leading-6 text-secondary">
                Four short answers become an email you can review before sending.
              </p>
              <div className="mt-6 flex flex-col gap-5">
                <Field id="name" label="Name" error={errors.name}>
                  <input
                    {...control("name")}
                    autoComplete="name"
                    value={fields.name}
                    onChange={(e) => update("name", e.target.value)}
                    style={{ height: 44 }}
                  />
                </Field>
                <Field id="email" label="Email" error={errors.email}>
                  <input
                    {...control("email")}
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.com"
                    value={fields.email}
                    onChange={(e) => update("email", e.target.value)}
                    style={{ height: 44 }}
                  />
                </Field>
                <Field id="type" label="Project type" error={errors.type}>
                  <div className="relative">
                    <select
                      {...control("type")}
                      value={fields.type}
                      onChange={(e) => update("type", e.target.value as InquiryType)}
                      style={{ height: 44, appearance: "none", paddingRight: 40 }}
                    >
                      <option value="" disabled>
                        Choose one
                      </option>
                      {inquiryTypes.map((t) => (
                        <option key={t}>{t}</option>
                      ))}
                    </select>
                    <ChevronDown {...icon} className="pointer-events-none absolute top-3.5 right-3 text-secondary" />
                  </div>
                </Field>
                <Field id="brief" label="Brief description" error={errors.brief}>
                  <textarea
                    {...control("brief")}
                    rows={3}
                    placeholder="What should it do, and who will use it?"
                    value={fields.brief}
                    onChange={(e) => update("brief", e.target.value)}
                    style={{ paddingBlock: 10, resize: "vertical", display: "block" }}
                  />
                </Field>
              </div>
            </div>
            <div className="shrink-0 border-t border-line px-5 py-4 sm:px-6">
              <button type="submit" className={`${buttonPrimary} w-full`}>
                Review my inquiry
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
              <h2 ref={readyRef} tabIndex={-1} className="text-2xl leading-8 font-semibold tracking-[-0.02em] outline-none">
                Your brief is ready to send
              </h2>
              <p className="mt-2 text-[15px] leading-6 text-secondary">
                Nothing has been sent yet. Open the draft in your email app, or copy the brief and send it to{" "}
                <span className="font-medium text-ink">{site.email}</span>.
              </p>
              <p className="mt-6 text-sm leading-6 whitespace-pre-wrap rounded-md border border-line bg-surface p-4 text-ink">
                {brief}
              </p>
            </div>
            <div className="flex shrink-0 flex-col gap-3 border-t border-line px-5 py-4 sm:px-6">
              <a href={mailto} className={buttonPrimary}>
                <Mail {...icon} />
                Open email draft
              </a>
              <div className="grid grid-cols-2 gap-3">
                <button type="button" onClick={() => setStep("form")} className={buttonSecondary}>
                  <ArrowLeft {...icon} />
                  Edit details
                </button>
                <CopyButton text={brief} label="Copy brief" />
              </div>
            </div>
          </>
        )}
      </Sheet>
    </InquiryContext>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`inquiry-${id}`} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`inquiry-${id}-error`} className="mt-1.5 text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function StartProject({
  type,
  className = buttonPrimary,
  onOpen,
}: {
  type?: InquiryType;
  className?: string;
  onOpen?: () => void;
}) {
  const openInquiry = useContext(InquiryContext);
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      className={className}
      onClick={() => {
        onOpen?.();
        openInquiry(type);
      }}
    >
      Start a project
    </button>
  );
}
