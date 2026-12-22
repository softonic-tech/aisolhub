import {
  HOME_DESC,
  HOME_TITLE,
  OG_IMAGE,
  SERVICES_DESC,
  SERVICES_TITLE,
  SITE_URL,
  SOCIAL_PROFILES,
  WORK_DESC,
  WORK_TITLE,
} from "../site.js";
import { LOCATIONS } from "./locations.js";
import { SUPPORTED_LOCALES } from "./locales.js";
import { projectsData } from "./projects.js";
import { SOLUTIONS } from "./solutions.js";

export const INDEX_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";
export const SEO_LAST_MODIFIED = "2026-12-22";

export const HOME_HREFLANG_LINKS = [
  ...SUPPORTED_LOCALES.map((loc) => ({
    lang: loc.code,
    href: `${SITE_URL}${loc.path}`,
  })),
  { lang: "x-default", href: `${SITE_URL}/` },
];

export const AREA_SERVED = [
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "AdministrativeArea", name: "European Union" },
  { "@type": "Country", name: "Spain" },
  { "@type": "Country", name: "France" },
  { "@type": "Country", name: "Germany" },
  { "@type": "Country", name: "Sweden" },
  { "@type": "Country", name: "Australia" },
  { "@type": "Country", name: "Saudi Arabia" },
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "City", name: "Dubai" },
  { "@type": "City", name: "Riyadh" },
  { "@type": "City", name: "London" },
  { "@type": "City", name: "Sydney" },
  { "@type": "City", name: "New York" },
];

export const SITE_NAV_ITEMS = [
  { name: "Services", url: `${SITE_URL}/services` },
  ...SOLUTIONS.slice(0, 5).map((sol) => ({ name: sol.shortTitle, url: `${SITE_URL}${sol.path}` })),
  { name: "Client Work", url: `${SITE_URL}/work` },
];

export const FAQS = [
  {
    q: "What AI services, AI software and AI tools does AI Solution Hub provide?",
    a: "We build and deploy custom AI agents, AI bots, WhatsApp and website AI chatbots, AI voice receptionists, custom AI websites, AI web apps, AI editors and n8n, Make and Zapier automations tailored to your business stack.",
  },
  {
    q: "Do I need a developer on staff for AI agents and n8n automation?",
    a: "No. We handle setup, testing, hosting and maintenance. You stay on WhatsApp while we run and monitor your AI agents, chatbots, automations and CRM integrations.",
  },
  {
    q: "Do you handle GoHighLevel (GHL) fixes and CRM fixes?",
    a: "Yes. We fix broken GoHighLevel workflows, duplicate contacts, A2P and email deliverability, calendar syncs, HubSpot, Zoho and Salesforce integrations, plus failing n8n, Make and Zapier webhooks.",
  },
  {
    q: "Do you provide hosting and server fixes for slow or down websites?",
    a: "Yes. We troubleshoot VPS and cloud servers including AWS, DigitalOcean, cPanel, Vercel, Cloudflare, Docker and Linux, fixing 502 and 504 errors, SSL, DNS, SPF and DKIM issues, speed bottlenecks and zero downtime migrations.",
  },
  {
    q: "Are you a peptides website builder and peptides dev expert?",
    a: "Yes. We have built storefronts, COA trained AI support, stock sync and automation systems for real research peptide brands including PeptideX Research, Primal Peps and Tigerlabz.",
  },
  {
    q: "Can you build custom AI websites, AI apps and AI editors?",
    a: "Yes. Beyond automation, we act as an AI software provider shipping fast SEO ready AI websites, internal AI apps, SaaS platforms and custom AI editing tools with full source code ownership.",
  },
  {
    q: "Can you set up an AI phone receptionist or WhatsApp AI chatbot?",
    a: "Yes. Our AI voice agents answer calls, qualify leads and book appointments into your calendar, while our WhatsApp AI bots handle 24/7 customer replies, order tracking and sales follow ups.",
  },
  {
    q: "Do you fix broken AI bots, agents or automations built by someone else?",
    a: "Yes. If an existing AI bot, n8n workflow, Make scenario, Zapier zap or API integration is broken, slow or giving inaccurate answers, we diagnose the bug, fix it and test it on real live data.",
  },
  {
    q: "How long does a typical AI project or urgent fix take?",
    a: "Urgent GHL, CRM, hosting or webhook fixes are usually diagnosed the same day and fixed within 24 to 72 hours. Full AI agents, AI websites, peptide stores and custom AI apps take two to four weeks.",
  },
  {
    q: "Which countries do you serve?",
    a: "We serve businesses remotely across the United States, United Kingdom, Europe, Australia, Saudi Arabia and the United Arab Emirates including Dubai, Riyadh, London, Sydney and New York.",
  },
  {
    q: "How much do your AI services and fixes cost?",
    a: "You get a clear fixed quote after a free 20 minute audit call. There are no bloated retainers and no lock in, and your domains, code, servers and CRM data stay 100 percent yours.",
  },
  {
    q: "Is my business data safe?",
    a: "Yes. Your accounts, API keys, cloud servers and credentials stay under your ownership. AI agents only access the exact scoped data required for their job.",
  },
];

export const businessSchema = {
  "@type": ["Organization", "ProfessionalService"],
  "@id": `${SITE_URL}/#business`,
  name: "AI Solution Hub (aisolhub)",
  legalName: "AI Solution Hub",
  alternateName: ["aisolhub", "AI Solution Hub"],
  slogan: "Automate the busywork. Grow the business.",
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
  availableLanguage: ["English", "Arabic", "Spanish", "French", "German", "Swedish"],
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
    "GoHighLevel fixes",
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
    "CRM Fixes and GoHighLevel Troubleshooting",
    "Hosting and Server Fixes",
    "Peptides Website Builder and Ecommerce Development",
    "WhatsApp AI Chatbot Development",
    "AI Voice Agent and Phone Receptionist",
    "n8n, Make and Zapier Workflow Automation",
  ],
  sameAs: SOCIAL_PROFILES,
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    telephone: "+923126413792",
    url: "https://wa.me/923126413792",
    availableLanguage: ["English", "Arabic", "Spanish", "French", "German", "Swedish"],
    areaServed: ["US", "GB", "EU", "ES", "FR", "DE", "SE", "AU", "SA", "AE"],
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "AI Solution Hub Services and Fixes",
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

export const siteNavigationSchema = {
  "@type": "ItemList",
  "@id": `${SITE_URL}/#navigation`,
  name: "Primary site navigation",
  itemListElement: SITE_NAV_ITEMS.map((item, idx) => ({
    "@type": "SiteNavigationElement",
    position: idx + 1,
    name: item.name,
    url: item.url,
  })),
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
    siteNavigationSchema,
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

export const servicesJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${SITE_URL}/services#webpage`,
      url: `${SITE_URL}/services`,
      name: SERVICES_TITLE,
      description: SERVICES_DESC,
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#business` },
      inLanguage: "en",
      dateModified: SEO_LAST_MODIFIED,
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: OG_IMAGE,
        width: 1200,
        height: 630,
      },
      breadcrumb: { "@id": `${SITE_URL}/services#breadcrumb` },
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${SITE_URL}/services#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
      ],
    },
    businessSchema,
    {
      "@type": "ItemList",
      name: "AI Solution Hub Services and Regions",
      numberOfItems: SOLUTIONS.length + LOCATIONS.length,
      itemListElement: [
        ...SOLUTIONS.map((sol, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: sol.shortTitle,
          url: `${SITE_URL}${sol.path}`,
        })),
        ...LOCATIONS.map((loc, idx) => ({
          "@type": "ListItem",
          position: SOLUTIONS.length + idx + 1,
          name: `AI Services in ${loc.shortName}`,
          url: `${SITE_URL}${loc.path}`,
        })),
      ],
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
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: solution.shortTitle, item: url },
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

export function buildLocationJsonLd(location) {
  const url = `${SITE_URL}${location.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: location.title,
        description: location.description,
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
        name: `AI Services and Technical Fixes in ${location.country}`,
        serviceType: "AI Services, AI Software, CRM Fixes, Hosting Fixes and Peptide Web Development",
        description: location.description,
        url,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: location.areaServedSchema,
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
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: location.shortName, item: url },
        ],
      },
      businessSchema,
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: location.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}

export function buildLocaleJsonLd(localePage) {
  const url = `${SITE_URL}${localePage.path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: localePage.title,
        description: localePage.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#business` },
        inLanguage: localePage.code,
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
        name: localePage.title,
        description: localePage.description,
        url,
        provider: { "@id": `${SITE_URL}/#business` },
        areaServed: localePage.areaServed,
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: "https://wa.me/923126413792",
          availableLanguage: [localePage.code, "en"],
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: localePage.code.toUpperCase(), item: url },
        ],
      },
      businessSchema,
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: localePage.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
    ],
  };
}
