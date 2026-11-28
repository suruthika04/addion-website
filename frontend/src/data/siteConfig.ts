/**
 * Addion Business Solutions - Master Site Configuration
 * 
 * Edit your company details, founder narrative, WhatsApp contact info,
 * and pre-filled inquiry messages directly in this file.
 */

export const siteConfig = {
  // Brand Information
  brandName: "Addion Business Solutions",
  brandLogo: "/images/logo.png",
  brandTagline: "We build digital systems that scale your business.",
  brandDescription:
    "Addion Business Solutions delivers high-converting bespoke websites, distinctive brand identities, and enterprise n8n workflow automations engineered to drive tangible business growth.",

  // Contact Information
  whatsappNumber: "919489764586", // Official WhatsApp Number (Indian country code 91)
  contactEmail: "contact@addionbusiness.com",
  location: "India",

  // Founder Information (Easily editable here)
  founder: {
    name: "Suruthika C D",
    title: "Founder & Lead Digital Architect",
    image: "/images/founder.jpg",
    bio: [
      "With a multidisciplinary foundation across software engineering, digital design systems, and workflow automation, I founded Addion Business Solutions to bridge the gap between creative execution and business operations.",
      "We partner with forward-thinking enterprises, modern agencies, and fast-growing businesses to engineer custom digital presences and streamline core workflows, replacing manual bottlenecks with dependable, high-precision automation.",
    ],
    philosophy:
      "True leverage is achieved when distinctive aesthetic craft is backed by disciplined automation. Every asset we design and every system we deploy must directly serve measurable business outcomes.",
    credentials: [
      { label: "Focus Areas", value: "Full-Stack Web, Brand Identity, Workflow Automation" },
      { label: "Core Stack", value: "Next.js, TypeScript, n8n, Tailwind CSS, Node.js" },
      { label: "Methodology", value: "Iterative Architecture, Clean Code, Outcome-Driven" },
      { label: "Availability", value: "Direct Strategic Partnerships & Select Client Engagements" },
    ],
  },

  // WhatsApp Pre-filled Messages for Various CTAs
  whatsappMessages: {
    generalInquiry: "Hello Addion Business Solutions, I would like to discuss a project.",
    startProject: "Hello Addion Business Solutions, I am interested in starting a new project with your team.",
    connectFounder: "Hello Suruthika C D, I would like to connect directly regarding an engagement with Addion Business Solutions.",
    floatingButton: "Hello Addion Business Solutions, I would like to discuss a project.",
    
    // Service-Specific Inquiry Messages
    serviceWeb: "Hello Addion Business Solutions, I would like to inquire about your Website Design & Development services.",
    servicePoster: "Hello Addion Business Solutions, I would like to inquire about your Poster Design and creative visual services.",
    serviceBranding: "Hello Addion Business Solutions, I would like to inquire about your Logo Design & Brand Identity services.",
    serviceAutomation: "Hello Addion Business Solutions, I would like to inquire about your Business Automation with n8n services.",
  },

  // Core Services
  services: [
    {
      id: "web-dev",
      number: "01",
      title: "Website Design & Development",
      description:
        "Custom, responsive, high-speed business websites engineered for conversion and brand authority.",
      deliverables: [
        "Modern Next.js & React App Architecture",
        "Sub-second load times & responsive performance",
        "Executive obsidian dark & light design systems",
        "Conversion-focused layouts & search optimization",
      ],
      whatsappKey: "serviceWeb",
    },
    {
      id: "poster-design",
      number: "02",
      title: "Poster Design",
      description:
        "High-impact promotional posters, campaign visuals, and digital marketing creatives tailored for clarity and recall.",
      deliverables: [
        "Executive promotional & event campaign key visuals",
        "High-resolution print-ready CMYK & digital RGB assets",
        "Consistent brand guidelines & typography hierarchy",
        "Multi-channel social & advertising format adaptations",
      ],
      whatsappKey: "servicePoster",
    },
    {
      id: "branding",
      number: "03",
      title: "Logo Design & Brand Identity",
      description:
        "Timeless, minimal logos and cohesive visual identity systems built for print and digital presence.",
      deliverables: [
        "Bespoke vector logo suites with versatile lockups",
        "Curated typographic pairings & deliberate color systems",
        "Comprehensive brand style guidelines & asset kits",
        "Stationery, digital collateral & presentation templates",
      ],
      whatsappKey: "serviceBranding",
    },
    {
      id: "automation",
      number: "04",
      title: "Business Automation with n8n",
      description:
        "Custom end-to-end workflow automation connecting CRMs, WhatsApp, spreadsheets, and internal tools to eliminate repetitive manual work.",
      deliverables: [
        "Direct WhatsApp business messaging & lead routing flows",
        "Multi-app integration connecting Google Sheets, Airtable & CRMs",
        "Automated customer onboarding & payment confirmation webhooks",
        "Self-hosted or cloud n8n orchestrations with zero recurring license waste",
      ],
      whatsappKey: "serviceAutomation",
    },
  ],

  // 3-Step Execution Strip
  processSteps: [
    {
      step: "01",
      title: "Discovery & Scope",
      description:
        "We analyze your business architecture, target clientele, and operational bottlenecks to define clear deliverables, milestones, and technical specifications.",
    },
    {
      step: "02",
      title: "Design & Build",
      description:
        "Iterative sprints translating your objectives into high-fidelity design systems, robust frontend code, and resilient automation pipelines.",
    },
    {
      step: "03",
      title: "Launch & Handover",
      description:
        "Rigorous cross-device testing, deployment to edge infrastructure, thorough documentation, and seamless handover with operational support.",
    },
  ],

  // Navigation Links
  navLinks: [
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "Book Service", href: "#book-service" },
    { label: "Founder", href: "#founder" },
    { label: "Contact", href: "#contact" },
  ],
};

/**
 * Helper to construct an official WhatsApp link with URI-encoded text
 */
export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}
