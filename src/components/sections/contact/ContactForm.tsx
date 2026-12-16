"use client";

import { useSearchParams } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { SuccessPanel } from "@/components/ui/SuccessPanel";
import { developmentCategories } from "@/content/development-categories";
import { contactTopics, resolveEnquiry } from "@/content/pricing";
import {
  contactMailto,
  submitContact,
  validateContact,
  type ContactErrors,
  type ContactPayload,
} from "@/lib/contact";
import type { ContactTopic } from "@/types";

type FormState = "idle" | "sending" | "success" | "error" | "unconfigured";
type TextValues = Pick<ContactPayload, "name" | "email" | "company" | "message" | "botcheck">;

const INITIAL: TextValues = { name: "", email: "", company: "", message: "", botcheck: "" };

const inputClass =
  "w-full border-0 border-b border-line-strong bg-transparent py-3 text-lg text-paper placeholder:text-mute/60 transition-colors focus:border-accent focus-visible:outline-none focus-visible:shadow-[0_1px_0_0_var(--color-accent)] aria-[invalid=true]:border-status-build";

const topicOptions = contactTopics.map((option) => ({ value: option.value as string, label: option.label }));

const categoryOptions = [
  { value: "", label: "Not sure yet" },
  ...developmentCategories.map((item) => ({ value: item.id as string, label: item.name })),
];

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: ReactNode;
}

function Field({ id, label, error, optional, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="meta flex items-center justify-between">
        <span>{label}</span>
        {optional && <span className="normal-case tracking-normal opacity-70">Optional</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-status-build">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm() {
  const params = useSearchParams();
  const selected = resolveEnquiry(params.get("enquiry"));

  const [dismissed, setDismissed] = useState(false);
  const [topicChoice, setTopicChoice] = useState<ContactTopic | null>(null);
  const [categoryChoice, setCategoryChoice] = useState<string | null>(null);
  const [values, setValues] = useState<TextValues>(INITIAL);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [state, setState] = useState<FormState>("idle");
  const [feedback, setFeedback] = useState("");
  const [sentName, setSentName] = useState("");

  const enquiry = dismissed ? null : selected;
  const topic: ContactTopic = topicChoice ?? enquiry?.topic ?? "project";
  const category = categoryChoice ?? enquiry?.categoryId ?? "";
  const categoryName = developmentCategories.find((item) => item.id === category)?.name ?? "";

  // The label sent with the message: the chosen project category, or the package/service selected on the pricing page.
  const enquiryLabel = topic === "project" && categoryName ? `${categoryName} project` : (enquiry?.label ?? "");

  const payload: ContactPayload = { ...values, topic, enquiry: enquiryLabel };

  const update = (field: keyof TextValues) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === "sending") return;

    const found = validateContact(payload);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setState("idle");
      setFeedback("Please check the highlighted fields.");
      return;
    }

    setState("sending");
    setFeedback("");
    const firstName = values.name.trim().split(" ")[0];
    const result = await submitContact(payload);
    setState(result.status);
    setFeedback(result.message);
    if (result.status === "success") {
      setSentName(firstName);
      setValues(INITIAL);
    }
  };

  const showMailFallback = state === "error" || state === "unconfigured";

  if (state === "success") {
    return (
      <SuccessPanel
        title={sentName ? `Thank you, ${sentName}.` : "Thank you."}
        message="Your message has been sent. We’ll reply to the email address you gave."
        actionLabel="Send another message"
        onAction={() => {
          setState("idle");
          setFeedback("");
        }}
      />
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-8" aria-label="Contact form">
      {enquiry && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-accent/40 bg-accent/10 px-5 py-4">
          <p className="text-sm">
            <span className="meta mr-3 text-accent">Enquiring about</span>
            {enquiry.label}
          </p>
          <button
            type="button"
            onClick={() => setDismissed(true)}
            className="meta link-underline"
            aria-label={`Remove selection: ${enquiry.label}`}
          >
            Clear
          </button>
        </div>
      )}

      <Field id="contact-topic" label="What is this about?">
        <Select
          id="contact-topic"
          value={topic}
          options={topicOptions}
          onChange={(value) => setTopicChoice(value as ContactTopic)}
        />
      </Field>

      {topic === "project" && (
        <Field id="contact-category" label="Project category" optional>
          <Select
            id="contact-category"
            value={category}
            options={categoryOptions}
            onChange={(value) => setCategoryChoice(value)}
          />
        </Field>
      )}

      <Field id="contact-name" label="Name" error={errors.name}>
        <input
          id="contact-name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={update("name")}
          className={inputClass}
          placeholder="Your name"
          aria-required="true"
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
        />
      </Field>

      <Field id="contact-email" label="Email" error={errors.email}>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={update("email")}
          className={inputClass}
          placeholder="you@company.com"
          aria-required="true"
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
        />
      </Field>

      <Field id="contact-company" label="Company" optional>
        <input
          id="contact-company"
          name="company"
          type="text"
          autoComplete="organization"
          value={values.company}
          onChange={update("company")}
          className={inputClass}
          placeholder="Company name"
        />
      </Field>

      <Field id="contact-message" label="Your requirements" error={errors.message}>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={update("message")}
          className={`${inputClass} resize-y`}
          placeholder="Briefly describe what you want to build or look after."
          aria-required="true"
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
        />
      </Field>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Leave this field empty
          <input
            type="text"
            name="botcheck"
            tabIndex={-1}
            autoComplete="off"
            value={values.botcheck}
            onChange={update("botcheck")}
          />
        </label>
      </div>

      <p className="text-xs text-paper/50">
        Sending an enquiry does not confirm that a project has been accepted or reserve development resources.
      </p>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send message"}
        </Button>
        {showMailFallback && (
          <Button href={contactMailto(payload)} variant="ghost">
            Email us instead
          </Button>
        )}
      </div>

      <p
        role="status"
        aria-live="polite"
        className={feedback ? "text-paper/80" : "sr-only"}
      >
        {feedback}
      </p>
    </form>
  );
}