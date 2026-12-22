import { HOME_DESC, HOME_TITLE, OG_IMAGE, SITE_URL, WORK_DESC, WORK_TITLE } from "../site.js";
import { projectsData } from "./projects.js";
import { SOLUTIONS } from "./solutions.js";

export const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
export const SEO_LAST_MODIFIED = "2026-12-22";

export const AREA_SERVED = [
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "AdministrativeArea", name: "European Union" },
  { "@type": "Country", name: "Australia" },
  { "@type": "Country", name: "Saudi Arabia" },
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "City", name: "Dubai" },
  { "@type": "City", name: "Riyadh" },
  { "@type": "City", name: "London" },
  { "@type": "City", name: "Sydney" },
  { "@type": "City", name: "New York" },
];

export const FAQS = [
  {
    q: "What AI services, AI software and AI tools does AI Solution Hub provide?",
    a: "We build and deploy custom AI agents, AI bots, WhatsApp and website AI chatbots, AI voice receptionists, custom AI websites, AI web apps, AI editors and n8n / Make / Zapier automations tailored to your stack.",
  },
  {
    q: "Do I need a developer on staff for AI agents and n8n automation?",
    a: "No. We handle setup, testing, hosting and maintenance. You stay on WhatsApp while we run and monitor your AI agents, chatbots, automations and CRM integrations.",
  },
  {
    q: "Do you handle GoHighLevel (GHL) fixes and CRM fixes?",
    a: "Yes. We fix broken GoHighLevel workflows, duplicate contacts, A2P/email deliverability, calendar syncs, HubSpot, Zoho and Salesforce integrations, plus failing n8n, Make and Zapier webhooks.",
  },
  {
    q: "Do you provide hosting and server fixes for slow or down websites?",
    a: "Yes. We troubleshoot VPS and cloud servers (AWS, DigitalOcean, cPanel, Vercel, Cloudflare, Docker, Linux), fix 502/504 errors, SSL/DNS/SPF/DKIM issues, speed bottlenecks and zero-downtime migrations.",
  },
  {
    q: "Are you a peptides website builder and peptides dev expert?",
    a: "Yes. We have built storefronts, COA-trained AI support, stock sync and automation systems for real research-peptide brands including PeptideX Research, Primal Peps and Tigerlabz.",
  },
  {
    q: "Can you build custom AI websites, AI apps and AI editors?",
    a: "Yes. Beyond automation, we act as an AI software provider shipping fast SEO-ready AI websites, internal AI apps, SaaS platforms and custom AI editing tools with full source-code ownership.",
  },
  {
    q: "Can you set up an AI phone receptionist or WhatsApp AI chatbot?",
    a: "Yes. Our AI voice agents answer calls, qualify leads and book appointments into your calendar, while our WhatsApp AI bots handle 24/7 customer replies, order tracking and sales follow-ups.",
  },
  {
    q: "Do you fix broken AI bots, agents or automations built by someone else?",
    a: "Yes. If an existing AI bot, n8n workflow, Make scenario, Zapier zap or API integration is broken, slow or hallucinating, we diagnose the bug, fix it and test it on real production data.",
  },
  {
    q: "How long does a typical AI project or urgent fix take?",
    a: "Urgent GHL, CRM, hosting or webhook fixes are usually diagnosed the same day and fixed within 24 to 72 hours. Full AI agents, AI websites, peptide stores and custom AI apps take two to four weeks.",
  },
  {
    q: "Which countries do you serve?",
    a: "We serve businesses remotely in English across the United States, United Kingdom, Europe, Australia, Saudi Arabia and the United Arab Emirates (including Dubai, Riyadh, London, Sydney and New York).",
  },
  {
    q: "How much do your AI services and fixes cost?",
    a: "You get a clear fixed quote after a free 20-minute audit call. No bloated retainers and no lock-in — your domains, code, servers and CRM data stay 100% yours.",
  },
  {
    q: "Is my business data safe?",
    a: "Yes. Your accounts, API keys, cloud servers and credentials stay under your ownership. AI agents only access the exact scoped data required for their job.",
  },
];

export const businessSchema = {
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#business`,
  name: "AI Solution Hub (aisolhub)",
  alternateName: ["aisolhub", "AI Solution Hub"],
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/favicon-512.png`,
    width: 512,
    height: 512,
  },
  description: HOME_DESC,
  telephone: "+923126413792",
  priceRange: "$$",
  areaServed: AREA_SERVED,
  availableLanguage: ["English"],
  knowsAbout: [
    "AI services",
    "AI software development",
    "AI agents",
    "AI bots",
    "AI chatbots",
    "AI automation",
    "AI websites",
    "AI web apps",
    "AI tools",
    "AI editors",
    "CRM fixes",
    "GoHighLevel (GHL) fixes",
    "HubSpot and Zoho CRM troubleshooting",
    "Hosting and server fixes",
    "Cloudflare, DNS, SSL and VPS repair",
    "Peptides website builder",
    "Research peptide ecommerce development",
    "n8n, Make and Zapier workflow automation",
    "WhatsApp AI bots",
    "AI voice agents and phone receptionists",
  ],
  serviceType: [
    "AI Services",
    "AI Software Provider",
    "AI Agents and Chatbots",
    "AI Automation",
    "AI Websites, AI Apps and AI Editors",
    "CRM Fixes and GoHighLevel (GHL) Troubleshooting",
    "Hosting and Server Fixes",
    "Peptides Website Builder and Ecommerce Development",
    "n8n, Make and Zapier Workflow Automation",
    "WhatsApp AI Bot and Voice Receptionist",
  ],
  sameAs: ["https://www.linkedin.com/in/aisolhub", `${SITE_URL}/cv.pdf`],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: "+923126413792",
    url: "https://wa.me/923126413792",
    availableLanguage: ["English"],
    areaServed: ["US", "GB", "EU", "AU", "SA", "AE"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AI Solution Hub Services & Fixes",
    itemListElement: SOLUTIONS.map((sol) => ({
      "@type": "Offer",
      url: `${SITE_URL}${sol.path}`,
      itemOffered: {
        "@type": "Service",
        name: sol.shortTitle,
        description: sol.description,
        url: `${SITE_URL}${sol.path}`,
      },
    })),
  },
};

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "AI Solution Hub (aisolhub)",
      alternateName: "aisolhub",
      url: `${SITE_URL}/`,
      inLanguage: "en",
      description: HOME_DESC,
      publisher: { "@id": `${SITE_URL}/#business` },
    },
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: HOME_TITLE,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      description: HOME_DESC,
      inLanguage: "en",
      dateModified: SEO_LAST_MODIFIED,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: OG_IMAGE,
        width: 1200,
        height: 630,
      },
      breadcrumb: { "@id": `${SITE_URL}/#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/#breadcrumb`,
      itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` }],
    },
    businessSchema,
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export const workJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/work#webpage`,
      url: `${SITE_URL}/work`,
      name: WORK_TITLE,
      description: WORK_DESC,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en",
      dateModified: SEO_LAST_MODIFIED,
      breadcrumb: { "@id": `${SITE_URL}/work#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/work#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Work", item: `${SITE_URL}/work` },
      ],
    },
    {
      "@type": "ItemList",
      name: "AI Solution Hub (aisolhub) client projects",
      numberOfItems: projectsData.length,
      itemListElement: projectsData.map((project, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: project.title,
        url: project.liveUrl || `${SITE_URL}/work`,
      })),
    },
  ],
};

export function buildSolutionJsonLd(solution) {
  const url = `${SITE_URL}${solution.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: solution.title,
        description: solution.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${url}#service` },
        inLanguage: "en",
        dateModified: SEO_LAST_MODIFIED,
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: OG_IMAGE,
          width: 1200,
          height: 630,
        },
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: solution.shortTitle,
        serviceType: solution.shortTitle,
        description: solution.description,
        url,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: AREA_SERVED,
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: "https://wa.me/923126413792",
          availableLanguage: ["English"],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: solution.shortTitle, item: url },
        ],
      },
      businessSchema,
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: solution.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
