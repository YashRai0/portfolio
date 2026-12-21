import { SITE_CONFIG } from "./siteConfig";

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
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

export function getWebSiteSchema() {
  return {
    "@context": "https://schema.org",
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

export function getProfilePageSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: `${SITE_CONFIG.url}/about`,
    name: `About ${SITE_CONFIG.name} | Full-Stack & AI Developer`,
    mainEntity: {
      "@id": `${SITE_CONFIG.url}/#person`,
    },
  };
}

export function getCollectionPageSchema(items: Array<{ name: string; url: string; description: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: `${SITE_CONFIG.url}/work`,
    name: `Projects & Case Studies | ${SITE_CONFIG.name}`,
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
  };
}

export function getSoftwareApplicationSchema(app: {
  name: string;
  url: string;
  applicationUrl: string;
  codeRepository?: string;
  description: string;
  category: string;
  featureList: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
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
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function getBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
