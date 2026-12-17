import type { Metadata } from "next";
import { StartLinks } from "@/components/sections/start/StartLinks";
import { buildMetadata } from "@/lib/seo";

/** Link-in-bio page for Instagram. Hidden from search engines on purpose. */
export const metadata: Metadata = buildMetadata({
  title: "Start",
  description: "Plan a project, see pricing, chat on WhatsApp or browse Senovra’s work.",
  path: "/start/",
  noIndex: true,
});

export default function StartPage() {
  return <StartLinks />;
}