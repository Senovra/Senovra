import type { Faq } from "@/types";

/**
 * Accessible FAQ accordion built on native <details>, so every answer stays in
 * the page’s HTML for search engines and AI assistants, open or closed.
 */
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line border-y border-line">
      {faqs.map((faq) => (
        <details key={faq.question} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 sm:py-8 [&::-webkit-details-marker]:hidden">
            <h3 className="display-sm max-w-3xl">{faq.question}</h3>
            <span
              aria-hidden="true"
              className="relative block size-5 shrink-0 transition-transform duration-500 ease-[var(--ease-expo)] group-open:rotate-45"
            >
              <span className="absolute left-0 top-1/2 h-px w-full bg-current" />
              <span className="absolute left-1/2 top-0 h-full w-px bg-current" />
            </span>
          </summary>
          <p className="lead max-w-3xl pb-8 sm:pb-10">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}