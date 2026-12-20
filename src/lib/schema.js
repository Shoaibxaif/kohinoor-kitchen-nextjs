import { SITE } from "@/constants/siteConfig";

export const BUSINESS_ID = `${SITE.url}/#business`;
export const WEBSITE_ID = `${SITE.url}/#website`;

export const AREA_SERVED = [
  { "@type": "City", name: "Delhi" },
  { "@type": "City", name: "Noida" },
  { "@type": "City", name: "Gurugram" },
  { "@type": "City", name: "Ghaziabad" },
  { "@type": "City", name: "Faridabad" },
];

export function buildRootGraphSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${SITE.url}/`,
        name: SITE.name,
        inLanguage: "en-IN",
        publisher: { "@id": BUSINESS_ID },
      },
      {
        "@type": "HomeAndConstructionBusiness",
        additionalType: "https://schema.org/FurnitureStore",
        "@id": BUSINESS_ID,
        name: SITE.name,
        alternateName: "Kohinoor Kitchens",
        url: `${SITE.url}/`,
        telephone: SITE.phone,
        email: SITE.email,
        logo: `${SITE.url}/logo.png`,
        image: `${SITE.url}/og-image.jpg`,
        description:
          "Kohinoor Modular Kitchen designs, manufactures, and installs custom modular kitchens and home furniture across Delhi NCR from its Ghaziabad showroom.",
        address: {
          "@type": "PostalAddress",
          streetAddress: "G-396, Shaheed Nagar, Near Shaheed Nagar Metro Station, Pillar No. 142",
          addressLocality: "Ghaziabad",
          addressRegion: "Uttar Pradesh",
          postalCode: "201006",
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 28.67761,
          longitude: 77.33542,
        },
        hasMap: SITE.mapUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "10:00",
            closes: "19:00",
          },
        ],
        priceRange: "₹₹",
        sameAs: Object.values(SITE.social),
        areaServed: AREA_SERVED,
      },
    ],
  };
}

export function buildWebPageSchema({
  type = "WebPage",
  name,
  description,
  url,
}) {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": BUSINESS_ID },
    publisher: { "@id": BUSINESS_ID },
  };
}

export function buildBreadcrumbSchema(items) {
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

export function buildServiceSchema({ name, description, serviceType, url }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType,
    description,
    url,
    provider: { "@id": BUSINESS_ID },
    areaServed: AREA_SERVED,
  };
}

export function buildFaqSchema(items, url) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    ...(url ? { "@id": `${url}#faq` } : {}),
    mainEntity: items.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}
