import { MetaLabel } from "@/components/ui/MetaLabel";
import { Reveal } from "@/components/ui/Reveal";
import { SplitHeading } from "@/components/ui/SplitHeading";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  index: string;
  label: string;
  /** Supports "\n" and *accent* markers. */
  title: string;
  intro?: string;
  className?: string;
}

/** Opening of a page section: numbered label, headline and optional intro. */
export function SectionHeader({ index, label, title, intro, className }: SectionHeaderProps) {
  return (
    <header className={cn("space-y-8", className)}>
      <Reveal variant="fade" className="flex items-center justify-between border-t border-line pt-5">
        <MetaLabel>
          {index} / {label}
        </MetaLabel>
      </Reveal>
      <SplitHeading as="h2" className="display-md max-w-4xl" text={title} />
      {intro && (
        <Reveal delay={0.15} className="lead max-w-2xl">
          <p>{intro}</p>
        </Reveal>
      )}
    </header>
  );
}