import { SITE_CONFIG } from "./siteConfig";

export interface FaqEntry {
  question: string;
  answer: string;
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function getPersonNode() {
  return {
    "@type": "Person",
    "@id": `${SITE_CONFIG.url}/#person`,
    name: SITE_CONFIG.name,
    email: SITE_CONFIG.email,
    url: SITE_CONFIG.url,
    jobTitle: "Full-Stack Developer",
    description: SITE_CONFIG.description,
    homeLocation: {
      "@type": "Place",
      name: SITE_CONFIG.education.location,
    },
    sameAs: [
      SITE_CONFIG.github,
      SITE_CONFIG.linkedin,
      SITE_CONFIG.twitter,
      SITE_CONFIG.instagram,
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: SITE_CONFIG.education.institution,
      address: SITE_CONFIG.education.location,
    },
    knowsAbout: [
      "Full-Stack Development",
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "Python",
      "C++",
      "Java",
      "MongoDB",
      "PostgreSQL",
      "REST APIs",
      "AI-Assisted Development",
      "Retrieval-Augmented Generation (RAG)",
      "Generative AI",
      "Prompt Engineering",
      "Data Analysis",
    ],
  };
}

export function getWebSiteNode() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_CONFIG.url}/#website`,
    name: `${SITE_CONFIG.name} Portfolio`,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    inLanguage: "en-IN",
    author: {
      "@id": `${SITE_CONFIG.url}/#person`,
    },
  };
}

export function getGlobalGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [getWebSiteNode(), getPersonNode()],
  };
}

export function getFaqGraphSchema(faqs: FaqEntry[]) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${SITE_CONFIG.url}/#faq`,
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function getProfilePageGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${SITE_CONFIG.url}/about#profile`,
        url: `${SITE_CONFIG.url}/about`,
        name: `About ${SITE_CONFIG.name} | Full-Stack Developer & BCA Student`,
        mainEntity: {
          "@id": `${SITE_CONFIG.url}/#person`,
        },
      },
    ],
  };
}

export function getCollectionPageGraphSchema(
  items: Array<{ name: string; url: string; description: string }>
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${SITE_CONFIG.url}/work#collection`,
        url: `${SITE_CONFIG.url}/work`,
        name: `Projects — Prepnexia & ResumeAI4U | ${SITE_CONFIG.name}`,
        author: {
          "@id": `${SITE_CONFIG.url}/#person`,
        },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: items.map((item, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            url: item.url,
            name: item.name,
            description: item.description,
          })),
        },
      },
    ],
  };
}

export function getBreadcrumbNode(items: BreadcrumbItem[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function getCaseStudyGraphSchema(
  app: {
    name: string;
    url: string;
    applicationUrl: string;
    codeRepository?: string;
    description: string;
    category: string;
    featureList: string[];
  },
  breadcrumbs: BreadcrumbItem[]
) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${app.url}#app`,
        name: app.name,
        url: app.url,
        sameAs: app.applicationUrl,
        applicationCategory: app.category,
        operatingSystem: "Web",
        description: app.description,
        featureList: app.featureList,
        ...(app.codeRepository ? { isBasedOn: app.codeRepository } : {}),
        author: {
          "@id": `${SITE_CONFIG.url}/#person`,
        },
      },
      getBreadcrumbNode(breadcrumbs),
    ],
  };
}
