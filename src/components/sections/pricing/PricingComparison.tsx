"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Glass } from "@/components/ui/Glass";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { comparisonRows, plans } from "@/content/pricing";
import { cn } from "@/lib/utils";

const comparisonPlans = plans.filter((plan) => plan.price !== null);

function Cell({ value }: { value: string }) {
  return value === "—" ? <span className="text-mute/60">Not included</span> : <span>{value}</span>;
}

/** Desktop: a full table. Mobile: pick a plan and read its rows as a clean list. */
export function PricingComparison() {
  const [selected, setSelected] = useState(0);
  const plan = comparisonPlans[selected];

  return (
    <section id="compare" aria-label="Package comparison" className="scroll-mt-28 border-t border-line py-24 sm:py-32">
      <Container>
        <SectionHeader
          index="03"
          label="Compare"
          title="Every plan, *side by side.*"
          intro="What each monthly maintenance package includes."
        />

        <Glass spotlight={false} className="mt-14 hidden overflow-hidden rounded-3xl md:block">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Comparison of the Basic, Standard and Premium website maintenance plans</caption>
            <thead>
              <tr>
                <th scope="col" className="meta p-6 font-normal">
                  Feature
                </th>
                {comparisonPlans.map((item) => (
                  <th key={item.id} scope="col" className="p-6 align-bottom font-normal">
                    <span className="display-sm block">{item.name}</span>
                    <span className="meta mt-1 block">From USD {item.price} / month</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row) => (
                <tr key={row.label} className="border-t border-line transition-colors hover:bg-white/[0.04]">
                  <th scope="row" className="p-6 text-sm font-normal text-paper/75">
                    {row.label}
                  </th>
                  {row.values.map((value, index) => (
                    <td key={comparisonPlans[index].id} className="p-6 text-sm">
                      <Cell value={value} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Glass>

        <div className="mt-10 md:hidden">
          <div
            role="tablist"
            aria-label="Choose a plan to view"
            className="glass grid grid-cols-3 gap-1 rounded-full p-1.5"
          >
            {comparisonPlans.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected === index}
                onClick={() => setSelected(index)}
                className={cn(
                  "rounded-full py-2.5 text-center font-mono text-[0.72rem] uppercase tracking-[0.12em] transition-colors",
                  selected === index ? "bg-white/15 text-paper" : "text-mute",
                )}
              >
                {item.name}
              </button>
            ))}
          </div>

          <Glass spotlight={false} className="mt-4 rounded-3xl p-6">
            <p className="display-sm">{plan.name}</p>
            <p className="meta mt-1">From USD {plan.price} / month</p>
            <dl className="mt-4 divide-y divide-line">
              {comparisonRows.map((row) => (
                <div key={row.label} className="py-4">
                  <dt className="meta">{row.label}</dt>
                  <dd className="mt-1.5 text-sm">
                    <Cell value={row.values[selected]} />
                  </dd>
                </div>
              ))}
            </dl>
          </Glass>
        </div>

        <p className="mt-6 max-w-2xl text-sm text-paper/60">
          Complex web applications, marketplaces and specialised platforms are covered by Custom Maintenance, which is quoted individually.
        </p>
      </Container>
    </section>
  );
}