/** First focusable element: lets keyboard users jump past the header. */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[130] focus:rounded-full focus:bg-paper focus:px-5 focus:py-3 focus:font-mono focus:text-[0.72rem] focus:uppercase focus:tracking-[0.14em] focus:text-ink"
    >
      Skip to content
    </a>
  );
}