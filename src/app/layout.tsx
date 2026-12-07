import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Marcellus } from "next/font/google";
import "./globals.css";
import { MaintenanceScreen } from "@/components/layout/MaintenanceScreen";
import { SiteShell } from "@/components/layout/SiteShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { MAINTENANCE_MODE } from "@/config/maintenance";
import { siteConfig } from "@/config/site";
import { services } from "@/content/services";
import { rootMetadata, siteViewport } from "@/lib/seo";
import { graph, organizationSchema, websiteSchema } from "@/lib/structured-data";

/** Wordmark font: a flared serif close to the Senovra logo lettering. */
const brand = Marcellus({
  variable: "--font-marcellus",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const sans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = rootMetadata;
export const viewport: Viewport = siteViewport;

/**
 * Runs before the first paint. On repeat visits in the same session it hides
 * the loader immediately, so it never flashes. Only used on the live site:
 * during development the loader plays on every reload.
 * Keep the key in sync with LOADER_SESSION_KEY in components/loader/Loader.tsx.
 */
const SKIP_ENABLED = process.env.NODE_ENV === "production" && siteConfig.loader.oncePerSession;
const bootScript = SKIP_ENABLED
  ? `try{if(window.sessionStorage.getItem("senovra:loader")==="1"){document.documentElement.setAttribute("data-loader","skip")}}catch(e){}`
  : "";

/** Safety net: if scripts fail, the loader hides itself after 5 seconds. */
const failsafeCss =
  "@keyframes sv-failsafe{to{visibility:hidden;opacity:0;pointer-events:none}}[data-loader-root]{animation:sv-failsafe 0s linear 5s forwards}";

/** Without JavaScript, show content that animations would otherwise hide. */
const noScriptCss =
  '[data-loader-root]{display:none!important}[style*="opacity:0"],[style*="opacity: 0"]{opacity:1!important}[style*="translateY"],[style*="translate("],[style*="translateY("]{transform:none!important}';

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-GB"
      className={`${brand.variable} ${sans.variable} ${mono.variable}`}
      suppressHydrationWarning
    >
      <head>
        {bootScript && <script dangerouslySetInnerHTML={{ __html: bootScript }} />}
        <style dangerouslySetInnerHTML={{ __html: failsafeCss }} />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: noScriptCss }} />
        </noscript>
      </head>
      <body className="text-paper antialiased">
        <JsonLd data={graph(organizationSchema(services), websiteSchema())} />
        {MAINTENANCE_MODE ? (
          <SiteShell bare>
            <MaintenanceScreen />
          </SiteShell>
        ) : (
          <SiteShell>{children}</SiteShell>
        )}
      </body>
    </html>
  );
}