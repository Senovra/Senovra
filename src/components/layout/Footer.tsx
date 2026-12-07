"use client";

import { LOADER_SESSION_KEY } from "@/components/loader/Loader";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { ContactRow, MailIcon, PhoneIcon, SupportIcon } from "@/components/ui/ContactIcons";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Glass } from "@/components/ui/Glass";
import { MetaLabel } from "@/components/ui/MetaLabel";
import { Reveal } from "@/components/ui/Reveal";
import { SocialIcons } from "@/components/ui/SocialIcons";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { footerNav, legalNav } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { ctaContent } from "@/content/home";

/** Closing call to action in a glass panel, then links, contact details, social icons and legal. */
export function Footer() {
  const year = new Date().getFullYear();
  const isDev = process.env.NODE_ENV !== "production";

  const replayIntro = () => {
    try {
      window.sessionStorage.removeItem(LOADER_SESSION_KEY);
    } catch {
      // Storage blocked: reloading will still replay the intro.
    }
    window.location.reload();
  };

  return (
    <footer aria-labelledby="footer-heading" className="relative mt-10">
      <h2 id="footer-heading" className="sr-only">
        Contact Senovra
      </h2>

      <Container className="pb-8 pt-12">
        <Glass variant="strong" outline spotlight className="tone-gold rounded-[2rem]">
          <div
            aria-hidden="true"
            className="hex-lattice-warm pointer-events-none absolute inset-0 opacity-[0.07]"
            style={{
              WebkitMaskImage: "radial-gradient(ellipse 70% 90% at 15% 0%, #000, transparent 75%)",
              maskImage: "radial-gradient(ellipse 70% 90% at 15% 0%, #000, transparent 75%)",
            }}
          />
          <div className="relative grid gap-12 p-8 sm:p-12 lg:grid-cols-12 lg:items-end lg:p-16">
            <div className="lg:col-span-7">
              <Reveal variant="fade">
                <MetaLabel dot>{ctaContent.eyebrow}</MetaLabel>
              </Reveal>
              <SplitHeading as="p" className="display-lg mt-6" text={ctaContent.title} />
              <Reveal delay={0.15} className="lead mt-6 max-w-lg">
                <p>{ctaContent.text}</p>
              </Reveal>
              <Reveal delay={0.25} className="mt-9 flex flex-wrap gap-3">
                <Button href="/contact/" label="Contact">
                  {ctaContent.primary}
                </Button>
                <Button href="/pricing/" label="Pricing" variant="ghost">
                  {ctaContent.secondary}
                </Button>
              </Reveal>
            </div>

            <Reveal delay={0.2} className="grid gap-4 lg:col-span-5">
              <CopyEmail email={siteConfig.email} label={ctaContent.infoLabel} note={ctaContent.infoNote} />
              <CopyEmail
                email={siteConfig.supportEmail}
                label={ctaContent.supportLabel}
                note={ctaContent.supportNote}
              />
            </Reveal>
          </div>
        </Glass>

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-[0.8fr_0.9fr_1.6fr_1fr]">
          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title} className="space-y-3">
              <p className="meta">{group.title}</p>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <TransitionLink href={link.href} label={link.label} className="link-underline">
                      {link.label}
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="space-y-4">
            <p className="meta">Contact</p>
            <ul className="space-y-3.5">
              <li>
                <ContactRow
                  href={`mailto:${siteConfig.email}`}
                  label="General enquiries"
                  value={siteConfig.email}
                  icon={<MailIcon />}
                />
              </li>
              <li>
                <ContactRow
                  href={`mailto:${siteConfig.supportEmail}`}
                  label="Support"
                  value={siteConfig.supportEmail}
                  icon={<SupportIcon />}
                />
              </li>
              <li>
                <ContactRow
                  href={`tel:${siteConfig.phoneHref}`}
                  label="Phone"
                  value={siteConfig.phone}
                  icon={<PhoneIcon />}
                />
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <p className="meta">Follow</p>
            <SocialIcons />
            <p className="text-gradient-brand w-fit pt-2 font-medium tracking-tight">{siteConfig.tagline}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="meta">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
            {legalNav.map((link) => (
              <TransitionLink key={link.href} href={link.href} label={link.label} className="meta link-underline">
                {link.label}
              </TransitionLink>
            ))}
            {isDev && (
              <button type="button" onClick={replayIntro} className="meta link-underline">
                Replay intro
              </button>
            )}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="meta link-underline"
            >
              Back to top
            </button>
          </div>
        </div>
      </Container>
    </footer>
  );
}