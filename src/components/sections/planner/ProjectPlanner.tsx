"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type ChangeEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Glass } from "@/components/ui/Glass";
import { SuccessPanel } from "@/components/ui/SuccessPanel";
import { siteConfig } from "@/config/site";
import {
  featureOptions,
  haveOptions,
  plannerDisclaimer,
  plannerSteps,
  projectTypes,
  timingOptions,
  type PlannerOption,
} from "@/content/planner";
import { contactMailto, submitContact, type ContactPayload } from "@/lib/contact";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { whatsappUrl } from "@/lib/whatsapp";

type Direction = 1 | -1;
type Status = "idle" | "sending" | "success" | "error" | "unconfigured";

interface Details {
  name: string;
  email: string;
  company: string;
  notes: string;
  botcheck: string;
}

interface Errors {
  type?: string;
  name?: string;
  email?: string;
}

const STEP_COUNT = plannerSteps.length;
const LAST = STEP_COUNT - 1;
const DETAILS_STEP = plannerSteps.findIndex((item) => item.id === "details");
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const INITIAL_DETAILS: Details = { name: "", email: "", company: "", notes: "", botcheck: "" };

const inputClass =
  "w-full border-0 border-b border-line-strong bg-transparent py-3 text-lg text-paper placeholder:text-mute/60 transition-colors focus:border-accent focus-visible:outline-none focus-visible:shadow-[0_1px_0_0_var(--color-accent)] aria-[invalid=true]:border-status-build";

const labelsFor = (options: PlannerOption[], ids: string[]): string[] =>
  ids.map((id) => options.find((option) => option.id === id)?.label).filter((label): label is string => Boolean(label));

function Indicator({ on, multiple }: { on: boolean; multiple: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mt-0.5 flex size-5 shrink-0 items-center justify-center border transition-all duration-300",
        multiple ? "rounded-md" : "rounded-full",
        on ? "border-accent bg-accent text-ink" : "border-line-strong text-transparent",
      )}
    >
      <svg viewBox="0 0 16 16" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M3 8.5l3.2 3L13 4.5" />
      </svg>
    </span>
  );
}

interface ChoiceGridProps {
  options: PlannerOption[];
  selected: string[];
  multiple: boolean;
  label: string;
  onToggle: (option: PlannerOption) => void;
}

function ChoiceGrid({ options, selected, multiple, label, onToggle }: ChoiceGridProps) {
  return (
    <div role="group" aria-label={label} className="grid gap-3 sm:grid-cols-2">
      {options.map((option) => {
        const on = selected.includes(option.id);
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(option)}
            className="glass group relative overflow-hidden rounded-2xl p-4 text-left transition-transform duration-500 ease-[var(--ease-expo)] hover:-translate-y-0.5 active:scale-[0.99]"
          >
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-0 rounded-[inherit] border transition-all duration-500",
                on ? "border-accent/80 bg-accent/10 opacity-100" : "border-transparent opacity-0",
              )}
            />
            <span className="relative flex items-start justify-between gap-3">
              <span>
                <span className="block font-medium tracking-tight">{option.label}</span>
                {option.hint && <span className="mt-1 block text-sm text-paper/60">{option.hint}</span>}
              </span>
              <Indicator on={on} multiple={multiple} />
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function ProjectPlanner() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState<Direction>(1);
  const [type, setType] = useState<string | null>(null);
  const [features, setFeatures] = useState<string[]>([]);
  const [have, setHave] = useState<string[]>([]);
  const [timing, setTiming] = useState<string | null>(null);
  const [details, setDetails] = useState<Details>(INITIAL_DETAILS);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState("");
  const [sentName, setSentName] = useState("");

  const headingRef = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);

  const current = plannerSteps[step];

  /* ---------- summary ---------- */
  const typeLabel = labelsFor(projectTypes, type ? [type] : [])[0] ?? "";
  const featureLabels = labelsFor(featureOptions, features);
  const haveLabels = labelsFor(haveOptions, have);
  const timingLabel = labelsFor(timingOptions, timing ? [timing] : [])[0] ?? "";

  const summary: Array<{ key: string; value: string; step: number }> = [
    { key: "Looking for", value: typeLabel || "Not specified", step: 0 },
    { key: "It should", value: featureLabels.length ? featureLabels.join(", ") : "Not specified", step: 1 },
    { key: "Already have", value: haveLabels.length ? haveLabels.join(", ") : "Not specified", step: 2 },
    { key: "Preferred start", value: timingLabel || "Not specified", step: 3 },
  ];

  const extraLines = (): string[] => {
    const lines: string[] = [];
    if (details.company.trim()) lines.push(`Company: ${details.company.trim()}`);
    if (details.notes.trim()) lines.push("", `Notes: ${details.notes.trim()}`);
    return lines;
  };

  const formMessage = (): string =>
    ["Project planner enquiry", "", ...summary.map((row) => `${row.key}: ${row.value}`), ...extraLines()].join("\n");

  const whatsappMessage = (): string =>
    [
      "Hi Senovra, I used your project planner.",
      "",
      ...summary.map((row) => `${row.key}: ${row.value}`),
      "",
      `Name: ${details.name.trim()}`,
      ...extraLines(),
    ].join("\n");

  const buildPayload = (): ContactPayload => ({
    name: details.name.trim(),
    email: details.email.trim(),
    company: details.company.trim(),
    message: formMessage(),
    topic: "project",
    enquiry: `Project planner${typeLabel ? `: ${typeLabel}` : ""}`,
    botcheck: details.botcheck,
  });

  /* ---------- navigation ---------- */
  const go = (to: number, dir: Direction) => {
    interacted.current = true;
    setDirection(dir);
    setStep(to);
    setErrors({});
    setFeedback("");
  };

  const next = () => {
    if (step === 0 && !type) {
      setErrors({ type: "Please choose the closest match to continue." });
      return;
    }
    if (step === DETAILS_STEP) {
      const found: Errors = {};
      if (details.name.trim().length < 2) found.name = "Please tell us your name.";
      if (details.email.trim() && !EMAIL_PATTERN.test(details.email.trim())) {
        found.email = "That email address doesn’t look right.";
      }
      if (Object.keys(found).length > 0) {
        setErrors(found);
        return;
      }
    }
    go(Math.min(step + 1, LAST), 1);
  };

  const back = () => go(Math.max(step - 1, 0), -1);

  /* ---------- choices ---------- */
  const toggleMulti = (
    list: string[],
    setList: (value: string[]) => void,
    option: PlannerOption,
    all: PlannerOption[],
  ) => {
    if (list.includes(option.id)) {
      setList(list.filter((id) => id !== option.id));
      return;
    }
    if (option.exclusive) {
      setList([option.id]);
      return;
    }
    const exclusiveIds = all.filter((item) => item.exclusive).map((item) => item.id);
    setList([...list.filter((id) => !exclusiveIds.includes(id)), option.id]);
  };

  const updateDetail = (field: keyof Details) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setDetails((currentDetails) => ({ ...currentDetails, [field]: event.target.value }));
  };

  /* ---------- sending ---------- */
  const sendByForm = async () => {
    if (status === "sending") return;
    if (!EMAIL_PATTERN.test(details.email.trim())) {
      go(DETAILS_STEP, -1);
      setErrors({ email: "Add your email address so we can reply." });
      return;
    }
    setStatus("sending");
    setFeedback("");
    const firstName = details.name.trim().split(" ")[0];
    const result = await submitContact(buildPayload());
    setStatus(result.status);
    setFeedback(result.message);
    if (result.status === "success") setSentName(firstName);
  };

  const sendByWhatsApp = () => {
    window.open(whatsappUrl(whatsappMessage()), "_blank", "noopener,noreferrer");
    setFeedback("WhatsApp has opened in a new tab with your summary ready to send.");
  };

  const reset = () => {
    setStep(0);
    setDirection(1);
    setType(null);
    setFeatures([]);
    setHave([]);
    setTiming(null);
    setDetails(INITIAL_DETAILS);
    setErrors({});
    setStatus("idle");
    setFeedback("");
    setSentName("");
  };

  const optionalStep = step >= 1 && step <= 3;
  const nothingChosen =
    (step === 1 && features.length === 0) || (step === 2 && have.length === 0) || (step === 3 && !timing);
  const nextLabel = step === DETAILS_STEP ? "Review" : optionalStep && nothingChosen ? "Skip" : "Continue";

  const showMailFallback = status === "error" || status === "unconfigured";

  /* ---------- success ---------- */
  if (status === "success") {
    return (
      <Glass variant="strong" outline spotlight={false} className="mx-auto max-w-3xl rounded-[2rem] p-8 sm:p-12">
        <SuccessPanel
          title={sentName ? `Thank you, ${sentName}.` : "Thank you."}
          message="Your project summary has been sent to Senovra. We’ll reply to the email address you gave to discuss the next step."
          actionLabel="Plan another project"
          onAction={reset}
        />
      </Glass>
    );
  }

  /* ---------- step content ---------- */
  const renderStep = () => {
    switch (current.id) {
      case "type":
        return (
          <>
            <ChoiceGrid
              options={projectTypes}
              selected={type ? [type] : []}
              multiple={false}
              label="Project type"
              onToggle={(option) => {
                setType(option.id);
                setErrors({});
              }}
            />
            {errors.type && <p className="mt-4 text-sm text-status-build">{errors.type}</p>}
          </>
        );
      case "features":
        return (
          <ChoiceGrid
            options={featureOptions}
            selected={features}
            multiple
            label="What it should do"
            onToggle={(option) => toggleMulti(features, setFeatures, option, featureOptions)}
          />
        );
      case "have":
        return (
          <ChoiceGrid
            options={haveOptions}
            selected={have}
            multiple
            label="What you already have"
            onToggle={(option) => toggleMulti(have, setHave, option, haveOptions)}
          />
        );
      case "timing":
        return (
          <ChoiceGrid
            options={timingOptions}
            selected={timing ? [timing] : []}
            multiple={false}
            label="Preferred start"
            onToggle={(option) => setTiming(timing === option.id ? null : option.id)}
          />
        );
      case "details":
        return (
          <div className="relative space-y-7">
            <div>
              <label htmlFor="planner-name" className="meta block">
                Name
              </label>
              <input
                id="planner-name"
                type="text"
                autoComplete="name"
                value={details.name}
                onChange={updateDetail("name")}
                className={inputClass}
                placeholder="Your name"
                aria-required="true"
                aria-invalid={errors.name ? true : undefined}
              />
              {errors.name && <p className="mt-2 text-sm text-status-build">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="planner-email" className="meta block">
                Email
              </label>
              <input
                id="planner-email"
                type="email"
                autoComplete="email"
                value={details.email}
                onChange={updateDetail("email")}
                className={inputClass}
                placeholder="you@company.com"
                aria-invalid={errors.email ? true : undefined}
              />
              {errors.email ? (
                <p className="mt-2 text-sm text-status-build">{errors.email}</p>
              ) : (
                <p className="mt-2 text-sm text-paper/50">Needed if you send by email. Optional for WhatsApp.</p>
              )}
            </div>
            <div>
              <label htmlFor="planner-company" className="meta flex items-center justify-between">
                <span>Company</span>
                <span className="normal-case tracking-normal opacity-70">Optional</span>
              </label>
              <input
                id="planner-company"
                type="text"
                autoComplete="organization"
                value={details.company}
                onChange={updateDetail("company")}
                className={inputClass}
                placeholder="Company name"
              />
            </div>
            <div>
              <label htmlFor="planner-notes" className="meta flex items-center justify-between">
                <span>Anything else we should know?</span>
                <span className="normal-case tracking-normal opacity-70">Optional</span>
              </label>
              <textarea
                id="planner-notes"
                rows={4}
                value={details.notes}
                onChange={updateDetail("notes")}
                className={`${inputClass} resize-y`}
                placeholder="Goals, examples you like, anything that matters."
              />
            </div>

            {/* Honeypot: hidden from people, filled in by bots. */}
            <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
              <label>
                Leave this field empty
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={details.botcheck}
                  onChange={updateDetail("botcheck")}
                />
              </label>
            </div>
          </div>
        );
      default:
        return (
          <div>
            <dl className="divide-y divide-line rounded-2xl border border-line bg-white/[0.03]">
              {summary.map((row) => (
                <div key={row.key} className="flex flex-wrap items-start justify-between gap-3 px-5 py-4">
                  <div className="min-w-0">
                    <dt className="meta">{row.key}</dt>
                    <dd className="mt-1.5 text-paper/90">{row.value}</dd>
                  </div>
                  <button type="button" onClick={() => go(row.step, -1)} className="meta link-underline shrink-0">
                    Change
                  </button>
                </div>
              ))}
              <div className="flex flex-wrap items-start justify-between gap-3 px-5 py-4">
                <div className="min-w-0">
                  <dt className="meta">You</dt>
                  <dd className="mt-1.5 text-paper/90">
                    {details.name.trim()}
                    {details.company.trim() ? `, ${details.company.trim()}` : ""}
                    {details.email.trim() ? ` · ${details.email.trim()}` : ""}
                  </dd>
                  {details.notes.trim() && <dd className="mt-2 text-sm text-paper/65">{details.notes.trim()}</dd>}
                </div>
                <button type="button" onClick={() => go(DETAILS_STEP, -1)} className="meta link-underline shrink-0">
                  Change
                </button>
              </div>
            </dl>

            <p className="mt-6 text-xs leading-relaxed text-paper/55">{plannerDisclaimer}</p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Button onClick={sendByForm} disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : "Send to Senovra"}
              </Button>
              {siteConfig.whatsapp.enabled && (
                <Button variant="ghost" onClick={sendByWhatsApp}>
                  Continue on WhatsApp
                </Button>
              )}
              {showMailFallback && (
                <Button href={contactMailto(buildPayload())} variant="ghost">
                  Email us instead
                </Button>
              )}
            </div>

            <p
              role="status"
              aria-live="polite"
              className={cn(
                "mt-4 text-sm",
                status === "error" || status === "unconfigured" ? "text-status-build" : "text-paper/75",
                !feedback && "sr-only",
              )}
            >
              {feedback}
            </p>
          </div>
        );
    }
  };

  return (
    <Glass variant="strong" outline spotlight={false} className="mx-auto max-w-3xl rounded-[2rem] p-6 sm:p-10">
      <div className="flex items-center justify-between gap-4">
        <p className="meta">
          Step {step + 1} of {STEP_COUNT}
        </p>
        <p className="meta hidden sm:block">No prices, no commitment</p>
      </div>

      <div className="mt-4 flex gap-1.5" aria-hidden="true">
        {plannerSteps.map((item, index) => (
          <span key={item.id} className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/10">
            <motion.span
              className="absolute inset-0 origin-left rounded-full bg-[linear-gradient(90deg,#f5c27a,#f39bb3,#a78bfa)]"
              initial={false}
              animate={{ scaleX: index <= step ? 1 : 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
            />
          </span>
        ))}
      </div>

      <AnimatePresence mode="wait" initial={false} custom={direction}>
        <motion.div
          key={current.id}
          custom={direction}
          initial={{ opacity: 0, x: direction * 28 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction * -28 }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
          onAnimationComplete={() => {
            if (interacted.current) headingRef.current?.focus();
          }}
          className="mt-8"
        >
          <h2 ref={headingRef} tabIndex={-1} className="display-md outline-none">
            {current.title}
          </h2>
          <p className="mt-3 text-paper/65">{current.hint}</p>
          <div className="mt-8">{renderStep()}</div>
        </motion.div>
      </AnimatePresence>

      {step < LAST && (
        <div className="mt-10 flex items-center justify-between gap-4 border-t border-line pt-6">
          {step > 0 ? (
            <Button variant="ghost" onClick={back} icon={false}>
              Back
            </Button>
          ) : (
            <span />
          )}
          <Button onClick={next}>{nextLabel}</Button>
        </div>
      )}

      {step === LAST && (
        <div className="mt-8 border-t border-line pt-6">
          <Button variant="ghost" onClick={back} icon={false}>
            Back
          </Button>
        </div>
      )}
    </Glass>
  );
}