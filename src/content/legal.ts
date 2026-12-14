import { siteConfig } from "@/config/site";

/**
 * Legal text for the Privacy Policy and Terms & Conditions pages.
 * Written to match what the website actually does. Have it reviewed by a
 * legal adviser before relying on it, and update `updated` when it changes.
 * Legal enquiries use the address set as legalEmail in src/config/site.ts.
 */
export interface LegalSection {
  title: string;
  paragraphs: string[];
  /** Shows the legal email card under this section. */
  showLegalContact?: boolean;
}

export interface LegalDocument {
  title: string;
  description: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export const privacyPolicy: LegalDocument = {
  title: "Privacy Policy",
  description: "How Senovra collects, uses and protects information submitted through this website.",
  updated: "December 2026",
  intro:
    "This policy explains what information Senovra collects through this website, why, and the choices you have.",
  sections: [
    {
      title: "Information you send us",
      paragraphs: [
        "If you contact us through the contact form or the project planner, we receive the details you enter: your name, email address, company (optional), the topic of your enquiry, your project answers and your message. If you email or call us, we receive the information you share in that communication.",
        "If you choose to message us on WhatsApp, we receive the messages and details you send in that conversation, including your WhatsApp number.",
      ],
    },
    {
      title: "How we use it",
      paragraphs: [
        "We use this information only to respond to your enquiry, discuss a possible project or maintenance plan and manage the resulting communication. We do not sell your information and we do not use it for advertising.",
      ],
    },
    {
      title: "Service providers",
      paragraphs: [
        "Contact form and project planner submissions are delivered through a third-party form service, and images and videos on this website are delivered through Cloudinary. These providers process data only as needed to provide their service.",
        "If you choose to message us on WhatsApp, that conversation is handled by WhatsApp under its own terms and privacy policy.",
      ],
    },
    {
      title: "Cookies and similar technologies",
      paragraphs: [
        "This website does not use advertising cookies or third-party tracking. It uses your browser’s session storage to remember that the opening animation has already played during your visit. This is cleared when you close the browser tab.",
      ],
    },
    {
      title: "Retention and security",
      paragraphs: [
        "We keep enquiry correspondence for as long as needed to handle your request and to maintain a record of our communication. We take reasonable steps to protect the information we hold.",
      ],
    },
    {
      title: "Your choices",
      paragraphs: [
        `You can ask us to access, correct or delete the personal information we hold about you, or raise any privacy concern, by contacting us at ${siteConfig.legalEmail}.`,
      ],
      showLegalContact: true,
    },
    {
      title: "Changes to this policy",
      paragraphs: [
        "We may update this policy from time to time. The date at the top shows when it was last changed.",
      ],
    },
  ],
};

export const termsAndConditions: LegalDocument = {
  title: "Terms & Conditions",
  description: "The terms for using the Senovra website.",
  updated: "December 2026",
  intro: "These terms apply to your use of this website. By using it, you agree to them.",
  sections: [
    {
      title: "About this website",
      paragraphs: [
        "This website is operated by Senovra, a web development and software company based in Colombo, Sri Lanka. It provides information about our company, services, pricing and work.",
      ],
    },
    {
      title: "Use of the website",
      paragraphs: [
        "You may use this website for lawful purposes only. You agree not to misuse it, attempt to gain unauthorised access to it, or interfere with its operation.",
      ],
    },
    {
      title: "Intellectual property",
      paragraphs: [
        "The content, design and code of this website belong to Senovra unless stated otherwise. Project names, logos and screenshots shown in our portfolio belong to the respective clients and are shown with their permission. You may not copy or reuse them without consent.",
      ],
    },
    {
      title: "Pricing and project work",
      paragraphs: [
        "Prices and information on this website are general and are not a binding offer. Maintenance plan prices are starting prices, and the final quotation may depend on a website’s requirements. Any project or maintenance plan we undertake is governed by a separate written agreement between Senovra and the client.",
      ],
    },
    {
      title: "Accuracy and availability",
      paragraphs: [
        "We aim to keep the information on this website accurate and current, but we do not guarantee it is complete or error-free. We may change or suspend the website, including for maintenance, at any time.",
      ],
    },
    {
      title: "Limitation of liability",
      paragraphs: [
        "To the extent permitted by law, Senovra is not liable for any loss arising from your use of this website or from reliance on its content.",
      ],
    },
    {
      title: "External links",
      paragraphs: [
        "This website may link to other websites. We are not responsible for their content or practices.",
      ],
    },
    {
      title: "Governing law",
      paragraphs: ["These terms are governed by the laws of Sri Lanka."],
    },
    {
      title: "Contact",
      paragraphs: [`Questions about these terms, or any legal matter, can be sent to ${siteConfig.legalEmail}.`],
      showLegalContact: true,
    },
  ],
};