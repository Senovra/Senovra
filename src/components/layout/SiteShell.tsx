"use client";

import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { AmbientBackground } from "@/components/layout/AmbientBackground";
import { Cursor } from "@/components/layout/Cursor";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MobileDock } from "@/components/layout/MobileDock";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { SkipLink } from "@/components/layout/SkipLink";
import { TransitionProvider } from "@/components/layout/TransitionProvider";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { Loader } from "@/components/loader/Loader";
import { markSiteReady } from "@/hooks/useSiteReady";

interface SiteShellProps {
  children: ReactNode;
  /** True when the whole site is in maintenance mode: no header, footer or loader. */
  bare?: boolean;
}

/** Pages that use the plain backdrop only: no header, footer, loader, phone bar or WhatsApp button. */
const BARE_PAGES = ["/maintenance", "/start"];

/** Wraps every page with the backdrop, loader, header, cursor, page transitions, footer, phone bar and WhatsApp button. */
export function SiteShell({ children, bare = false }: SiteShellProps) {
  const pathname = usePathname();
  const clean = pathname.replace(/\/+$/, "") || "/";
  const isBare = bare || BARE_PAGES.includes(clean);

  useEffect(() => {
    if (isBare) {
      markSiteReady();
      return;
    }
    // Safety net: never leave page animations waiting.
    const timer = window.setTimeout(markSiteReady, 6000);
    return () => window.clearTimeout(timer);
  }, [isBare]);

  if (isBare) {
    return (
      <MotionConfig reducedMotion="user">
        <AmbientBackground />
        {children}
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <AmbientBackground />
      <TransitionProvider>
        <SkipLink />
        <ScrollProgress />
        <Loader />
        <Cursor />
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        {/* Space so the phone bar never covers the end of the page. */}
        <div aria-hidden="true" className="h-24 lg:hidden" />
        <MobileDock />
        <WhatsAppButton />
      </TransitionProvider>
    </MotionConfig>
  );
}