import React from "react";
import { BRAND_CONFIG } from "../../data/config";
import { FAQS_DATA } from "../../data/faqs";
import { SERVICES_DATA } from "../../data/services";

export const StructuredData: React.FC = () => {
  const schemaOrganization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": BRAND_CONFIG.companyName,
    "alternateName": ["Infinite Northstar", "Northstar MH17"],
    "url": "https://infinite-northstar-mh17.vercel.app/",
    "logo": "https://infinite-northstar-mh17.vercel.app/logo.svg",
    "image": "https://infinite-northstar-mh17.vercel.app/logo.svg",
    "founder": {
      "@type": "Person",
      "name": BRAND_CONFIG.founderName,
      "jobTitle": BRAND_CONFIG.founderTitle,
      "description": "Multidisciplinary Technology Specialist, AI Architect & Software Engineer"
    },
    "description": BRAND_CONFIG.brandStatement,
    "slogan": BRAND_CONFIG.primaryTagline,
    "areaServed": {
      "@type": "AdministrativeArea",
      "name": "Worldwide"
    },
    "knowsAbout": [
      "Artificial Intelligence",
      "Agentic AI",
      "Multi-Agent Systems",
      "Retrieval-Augmented Generation (RAG)",
      "Local Offline LLMs",
      "Machine Learning",
      "Deep Learning",
      "Computer Vision",
      "Natural Language Processing",
      "Full-Stack Software Engineering",
      "SaaS Product Development",
      "Python Automation",
      "Microsoft Excel VBA",
      "Power BI",
      "Power Automate",
      "PostgreSQL",
      "Cloud Deployment & DevOps",
      "Application Security"
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "INFINITE NORTHSTAR MH17 Technology Solutions",
      "itemListElement": SERVICES_DATA.slice(0, 15).map((s) => ({
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": s.name,
          "description": s.shortDesc,
          "category": s.domain
        }
      }))
    }
  };

  const schemaPerson = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": BRAND_CONFIG.founderName,
    "jobTitle": BRAND_CONFIG.founderTitle,
    "worksFor": {
      "@type": "Organization",
      "name": BRAND_CONFIG.companyName
    },
    "description": "Founder and CEO of INFINITE NORTHSTAR MH17. Multidisciplinary technology specialist, software engineer, and AI architect."
  };

  const schemaWebsite = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": BRAND_CONFIG.companyName,
    "url": "https://infinite-northstar-mh17.vercel.app/",
    "description": BRAND_CONFIG.brandStatement,
    "publisher": {
      "@type": "Organization",
      "name": BRAND_CONFIG.companyName
    }
  };

  const schemaBreadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://infinite-northstar-mh17.vercel.app/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Capabilities",
        "item": "https://infinite-northstar-mh17.vercel.app/#services"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Solutions",
        "item": "https://infinite-northstar-mh17.vercel.app/#solutions"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "SDLC",
        "item": "https://infinite-northstar-mh17.vercel.app/#sdlc"
      },
      {
        "@type": "ListItem",
        "position": 5,
        "name": "Founder",
        "item": "https://infinite-northstar-mh17.vercel.app/#founder"
      },
      {
        "@type": "ListItem",
        "position": 6,
        "name": "Contact",
        "item": "https://infinite-northstar-mh17.vercel.app/#contact"
      }
    ]
  };

  const schemaFaq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS_DATA.map((f) => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer
      }
    }))
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrganization) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaPerson) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaWebsite) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaBreadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaFaq) }}
      />
    </>
  );
};
