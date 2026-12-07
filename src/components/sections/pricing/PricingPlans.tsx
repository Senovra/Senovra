import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Glass } from "@/components/ui/Glass";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { enquiryHref, plans } from "@/content/pricing";

function Check() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="mt-1 size-3.5 shrink-0 text-accent"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M3 8.5l3.2 3L13 4.5" />
    </svg>
  );
}

/** Four equal plan cards. Hover or focus one: it rises, glows in its own colour and the others softly dim. */
export function PricingPlans() {
  return (
    <section id="plans" aria-label="Maintenance plans" className="scroll-mt-28 border-t border-line py-16 sm:py-24">
      <Container>
        <SectionHeader
          index="02"
          label="Maintenance plans"
          title="Plans that keep your website *in good shape.*"
          intro="Recurring monthly packages for websites that need looking after. Prices are starting prices; the final quotation may depend on your website’s requirements."
        />

        <ul className="dim-group mt-14 grid gap-6 pt-3 [--dim-top:-0.8rem] md:grid-cols-2 xl:grid-cols-4">
          {plans.map((plan, index) => (
            <li key={plan.id} className="dim-item">
              <Reveal delay={index * 0.07} className="h-full">
                <Glass tone={plan.tone} clip={false} className="flex h-full flex-col rounded-3xl p-7 sm:p-8">
                  {plan.popular && (
                    <span className="absolute -top-3 left-7 rounded-full bg-[linear-gradient(100deg,#f5c27a,#f39bb3)] px-3.5 py-1 font-mono text-[0.64rem] uppercase tracking-[0.14em] text-ink shadow-[0_8px_20px_-8px_rgba(0,0,0,0.6)]">
                      Most Popular
                    </span>
                  )}

                  <p className="meta w-fit rounded-full border border-line-strong px-3 py-1">{plan.audience}</p>

                  <h3 className="display-md mt-6">{plan.name}</h3>

                  <div className="mt-4 min-h-[5.5rem]">
                    {plan.price !== null ? (
                      <>
                        <p className="flex items-baseline gap-2">
                          <span className="meta">From USD</span>
                          <span className="display-lg text-gradient tabular-nums">{plan.price}</span>
                          <span className="text-mute">/ month</span>
                        </p>
                        <p className="meta mt-2">Starting price</p>
                      </>
                    ) : (
                      <p className="display-md">
                        Custom <span className="text-gradient">quotation</span>
                      </p>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-paper/65">{plan.summary}</p>

                  <ul className="mt-6 flex-1 space-y-3 border-t border-line pt-6">
                    {plan.includes.map((item) => (
                      <li key={item} className="flex gap-3 text-sm text-paper/85">
                        <Check />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8">
                    <Button href={enquiryHref(plan.id)} label="Contact" variant="ghost" fullWidth>
                      {plan.cta}
                    </Button>
                  </div>
                </Glass>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}