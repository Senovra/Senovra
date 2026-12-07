import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[1.15rem]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-[1.15rem]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

/** LinkedIn and Instagram as icons. An icon only appears once its link is set in site.ts. */
export function SocialIcons({ className }: { className?: string }) {
  const links = [
    { label: "LinkedIn", href: siteConfig.social.linkedin as string, icon: <LinkedInIcon /> },
    { label: "Instagram", href: siteConfig.social.instagram as string, icon: <InstagramIcon /> },
  ].filter((link) => link.href);

  if (links.length === 0) return null;

  return (
    <ul aria-label="Senovra on social media" className={cn("flex items-center gap-3", className)}>
      {links.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Senovra on ${link.label}`}
            className="glass inline-flex size-11 items-center justify-center rounded-full text-paper transition-all duration-500 hover:-translate-y-1 hover:border-accent/60 hover:text-accent"
          >
            {link.icon}
          </a>
        </li>
      ))}
    </ul>
  );
}