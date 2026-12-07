import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface IconProps {
  className?: string;
}

const svgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

/** Envelope: general enquiries. */
export function MailIcon({ className }: IconProps) {
  return (
    <svg {...svgProps} className={cn("size-[1.15rem]", className)}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

/** Headset: support. */
export function SupportIcon({ className }: IconProps) {
  return (
    <svg {...svgProps} className={cn("size-[1.15rem]", className)}>
      <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
      <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" />
    </svg>
  );
}

/** Phone handset. */
export function PhoneIcon({ className }: IconProps) {
  return (
    <svg {...svgProps} className={cn("size-[1.15rem]", className)}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

interface ContactRowProps {
  href: string;
  label: string;
  value: string;
  icon: ReactNode;
}

/** A contact line: a glass icon circle, a small label and the address or number. */
export function ContactRow({ href, label, value, icon }: ContactRowProps) {
  return (
    <a
      href={href}
      className="group -m-2 flex items-center gap-4 rounded-2xl p-2 transition-colors duration-500 hover:bg-white/[0.04]"
    >
      <span className="glass inline-flex size-11 shrink-0 items-center justify-center rounded-full text-accent transition-[transform,color,border-color] duration-700 ease-[var(--ease-expo)] group-hover:-translate-y-0.5 group-hover:border-accent/60 group-hover:text-paper">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="meta block">{label}</span>
        <span className="block break-all text-[0.95rem] tracking-tight">{value}</span>
      </span>
    </a>
  );
}