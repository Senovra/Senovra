import { siteConfig } from "@/config/site";
import type { ContactTopic } from "@/types";

export interface ContactPayload {
  name: string;
  email: string;
  company: string;
  message: string;
  topic: ContactTopic;
  /** Label of the selected package or service, e.g. "Standard maintenance plan". */
  enquiry: string;
  /** Hidden honeypot field. Real people never fill it in. */
  botcheck: string;
}

export type ContactErrors = Partial<Record<"name" | "email" | "message", string>>;

export interface ContactResult {
  status: "success" | "error" | "unconfigured";
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(payload: ContactPayload): ContactErrors {
  const errors: ContactErrors = {};
  if (payload.name.trim().length < 2) errors.name = "Please tell us your name.";
  if (!EMAIL_PATTERN.test(payload.email.trim())) errors.email = "Please enter a valid email address.";
  if (payload.message.trim().length < 10) errors.message = "Please add a few words about your project.";
  return errors;
}

/** Fallback when the form service isn't configured or fails. */
export function contactMailto(payload: Partial<ContactPayload> = {}): string {
  const subject = encodeURIComponent(
    payload.enquiry
      ? `Enquiry: ${payload.enquiry}`
      : `Project enquiry from ${payload.name?.trim() || "the Senovra website"}`,
  );
  const body = encodeURIComponent(
    [
      payload.name ? `Name: ${payload.name}` : "",
      payload.company ? `Company: ${payload.company}` : "",
      payload.enquiry ? `Enquiring about: ${payload.enquiry}` : "",
      "",
      payload.message ?? "",
    ].join("\n"),
  );
  return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
}

export async function submitContact(payload: ContactPayload): Promise<ContactResult> {
  const { accessKey, endpoint } = siteConfig.contactForm;

  if (!accessKey.trim()) {
    // Never prints the key. Helps you see whether the version you are looking at has one.
    console.warn("Senovra contact form: no Web3Forms access key was found in this version of the site.");

    return {
      status: "unconfigured",
      message:
        process.env.NODE_ENV !== "production"
          ? "No Web3Forms access key found. Paste it into src/config/form-key.ts, save the file, then restart npm run dev."
          : `The contact form isn’t switched on yet. Please email us at ${siteConfig.email}.`,
    };
  }

  // Bots fill the hidden field. Pretend success and send nothing.
  if (payload.botcheck) {
    return { status: "success", message: "Thank you. Your message has been sent." };
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: accessKey.trim(),
        subject: payload.enquiry
          ? `${payload.enquiry}: enquiry from ${payload.name.trim()}`
          : `New enquiry from ${payload.name.trim()}: Senovra website`,
        from_name: "Senovra website",
        name: payload.name.trim(),
        email: payload.email.trim(),
        company: payload.company.trim(),
        topic: payload.topic,
        enquiry: payload.enquiry,
        message: payload.message.trim(),
        botcheck: payload.botcheck,
      }),
      signal: controller.signal,
    });

    const data = (await response.json()) as { success?: boolean; message?: string };

    if (response.ok && data.success) {
      return { status: "success", message: "Thank you. Your message has been sent." };
    }
    return {
      status: "error",
      message: data.message ?? "Something went wrong. Please try again or email us directly.",
    };
  } catch {
    return {
      status: "error",
      message: "We couldn’t send your message. Please try again or email us directly.",
    };
  } finally {
    clearTimeout(timer);
  }
}