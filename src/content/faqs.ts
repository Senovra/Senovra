import { plans } from "@/content/pricing";
import { siteConfig } from "@/config/site";
import type { Faq } from "@/types";

const maintenancePrices = plans
  .filter((plan) => plan.price !== null)
  .map((plan) => `${plan.name} from USD ${plan.price} per month`)
  .join(", ");

export const homeFaqs: Faq[] = [
  {
    question: "What is Senovra?",
    answer:
      "Senovra is a web development and software company. It builds custom websites, web applications and business software, and provides website maintenance and ongoing support.",
  },
  {
    question: "When was Senovra founded?",
    answer: `Senovra was founded in ${siteConfig.foundingYear}.`,
  },
  {
    question: "What services does Senovra offer?",
    answer:
      "Senovra offers website development, web application development, UI/UX design, e-commerce development, custom software solutions, and website maintenance and support.",
  },
  {
    question: "Does Senovra build mobile apps?",
    answer:
      "No. Senovra builds websites, web applications and software for the web. It does not currently offer native mobile app development.",
  },
  {
    question: "Does Senovra maintain websites after launch?",
    answer:
      "Yes. Senovra provides website maintenance and support, including updates, security updates, bug fixing, performance improvements and ongoing technical support.",
  },
  {
    question: "How much does website maintenance cost?",
    answer: `Senovra’s monthly maintenance plans start at: ${maintenancePrices}. Complex platforms receive a custom quotation. Prices are starting prices and the final quotation may depend on the website’s requirements.`,
  },
  {
    question: "How do I start a project with Senovra?",
    answer: `Email ${siteConfig.email}, call ${siteConfig.phone}, or use the contact page. Describe what you want to build and Senovra will respond to discuss the project. Existing clients who need help with a website Senovra built can email ${siteConfig.supportEmail}.`,
  },
];

export const servicesFaqs: Faq[] = [
  {
    question: "What is the difference between a website and a web application?",
    answer:
      "A website mainly presents information, such as a company, its services or its portfolio. A web application lets people do things: sign in, manage data, process orders or use a dashboard. Senovra builds both.",
  },
  {
    question: "Does Senovra build e-commerce stores?",
    answer:
      "Yes. Senovra builds custom online stores with product and catalogue systems, shopping experiences, and checkout and payment integrations.",
  },
  {
    question: "Does Senovra offer UI/UX design on its own?",
    answer:
      "Senovra’s UI/UX design covers the interfaces and user experiences of the websites and applications it builds, including user journeys, wireframes, prototypes and design systems. It does not offer branding or logo design.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "Custom websites, web applications and software are quoted individually, depending on scope, complexity and functionality. Contact Senovra with a description of the project to discuss it. Website maintenance plans have starting prices, listed on the pricing page.",
  },
];

export const maintenanceFaqs: Faq[] = [
  {
    question: "What does website maintenance include?",
    answer:
      "Website updates, technical maintenance, bug fixing, performance improvements, security updates and ongoing technical support. The exact allowances depend on the plan.",
  },
  {
    question: "Why does a website need maintenance?",
    answer:
      "Software, browsers and security standards keep changing. Without regular updates a website can slow down, develop bugs or become vulnerable. Maintenance keeps it current, secure and fast.",
  },
  {
    question: "How do I get help with a website Senovra built?",
    answer: `Email ${siteConfig.supportEmail} and describe the issue. To ask about a new maintenance plan, email ${siteConfig.email} or see the pricing page.`,
  },
];

export const contactFaqs: Faq[] = [
  {
    question: "How can I contact Senovra?",
    answer: `For new projects, proposals and maintenance plans, email ${siteConfig.email}. For help with a website Senovra built, email ${siteConfig.supportEmail}. You can also call ${siteConfig.phone}, use LinkedIn, or send the contact form on this page.`,
  },
  {
    question: "Where is Senovra based?",
    answer: `Senovra is based in ${siteConfig.address.locality}, ${siteConfig.address.country}.`,
  },
  {
    question: "What should I include in my first message?",
    answer:
      "A short description of what you want to build or fix, who it is for, and any timing you have in mind. Senovra will reply to discuss next steps.",
  },
];