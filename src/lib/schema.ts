import { serviceAreas } from "@/content/areas";
import { categories, serviceHref, services, type Service } from "@/content/services";
import { site } from "@/content/site";

/*
 * Structured data (schema.org JSON-LD).
 * Ratings are deliberately not marked up: Google does not show review stars
 * for a business's own reviews on its own site, and the rating lives on Google.
 */

const businessId = `${site.url}/#business`;

const areaServed = serviceAreas.map((a) => ({
  "@type": "City",
  name: `${a.name}, ${a.state === "TN" ? "Tennessee" : "Kentucky"}`,
}));

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId,
    name: site.name,
    url: site.url,
    telephone: site.phone.e164,
    logo: `${site.url}/brand/logo-lockup-white.png`,
    image: `${site.url}/opengraph-image`,
    description:
      "Tree service and excavation company in White House, Tennessee: tree removal, trimming, stump grinding, lot clearing, excavation, grading, drainage and pond construction.",
    address: {
      "@type": "PostalAddress",
      postOfficeBoxNumber: site.address.poBox,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed,
    sameAs: [site.facebook, site.googleMaps],
    hasOfferCatalog: (["tree", "excavation"] as const).map((cat) => ({
      "@type": "OfferCatalog",
      name: categories[cat].label,
      itemListElement: services
        .filter((s) => s.category === cat)
        .map((s) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: s.title, url: `${site.url}${serviceHref(s)}` },
        })),
    })),
  };
}

export function serviceSchema(service: Service) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.short,
    url: `${site.url}${serviceHref(service)}`,
    provider: { "@id": businessId },
    areaServed,
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.href}`,
    })),
  };
}
