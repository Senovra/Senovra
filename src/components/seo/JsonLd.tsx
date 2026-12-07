import { jsonLdString } from "@/lib/utils";

interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown>>;
}

/** Adds structured data (JSON-LD) to a page so search engines and AI assistants can read it. */
export function JsonLd({ data }: JsonLdProps) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(data) }} />;
}