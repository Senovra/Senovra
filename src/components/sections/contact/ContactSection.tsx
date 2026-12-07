import { Suspense } from "react";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { Container } from "@/components/ui/Container";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Glass } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { ctaContent } from "@/content/home";
import { siteConfig } from "@/config/site";

export function ContactSection() {
  return (
    <section aria-label="Get in touch" className="py-16 sm:py-24">
      <Container className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <div className="space-y-4 lg:sticky lg:top-32">
            <CopyEmail email={siteConfig.email} label={ctaContent.infoLabel} note={ctaContent.infoNote} />
            <CopyEmail email={siteConfig.supportEmail} label={ctaContent.supportLabel} note={ctaContent.supportNote} />

            <Glass className="rounded-2xl p-5">
              <dl className="space-y-5">
                <div>
                  <dt className="meta">Phone</dt>
                  <dd className="mt-1.5">
                    <a href={`tel:${siteConfig.phoneHref}`} className="link-underline">
                      {siteConfig.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="meta">Location</dt>
                  <dd className="mt-1.5">
                    {siteConfig.address.locality}, {siteConfig.address.country}
                  </dd>
                </div>
                <div>
                  <dt className="meta">Elsewhere</dt>
                  <dd className="mt-1.5">
                    <a
                      href={siteConfig.social.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline"
                    >
                      LinkedIn
                    </a>
                  </dd>
                </div>
              </dl>
            </Glass>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-7">
          <div id="enquiry" className="scroll-mt-28">
            <Glass variant="strong" outline spotlight={false} className="rounded-[2rem] p-7 sm:p-10">
              <Suspense fallback={<div className="min-h-[28rem]" aria-hidden="true" />}>
                <ContactForm />
              </Suspense>
            </Glass>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}