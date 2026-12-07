"use client";

import { useState } from "react";
import { Glass } from "@/components/ui/Glass";
import { cn } from "@/lib/utils";

interface CopyEmailProps {
  email: string;
  label: string;
  note: string;
  className?: string;
}

/** Compact email card: write straight away, or copy the address with one click. */
export function CopyEmail({ email, label, note, className }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <Glass className={cn("rounded-2xl p-5", className)}>
      <p className="meta">{label}</p>
      <a href={`mailto:${email}`} className="link-underline mt-2 inline-block break-all text-lg font-medium">
        {email}
      </a>
      <p className="mt-2 text-sm text-paper/60">{note}</p>
      <div className="mt-4 flex items-center gap-2">
        <a
          href={`mailto:${email}`}
          className="rounded-full border border-line-strong px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] transition-colors hover:border-accent hover:text-accent"
        >
          Write
        </a>
        <button
          type="button"
          onClick={copy}
          className="rounded-full border border-line-strong px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.14em] transition-colors hover:border-accent hover:text-accent"
        >
          {copied ? "Copied" : "Copy"}
        </button>
        <span role="status" aria-live="polite" className="sr-only">
          {copied ? `${email} copied to clipboard` : ""}
        </span>
      </div>
    </Glass>
  );
}