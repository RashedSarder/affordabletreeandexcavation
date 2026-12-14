import type { Metadata } from "next";
import { EstimateSection } from "@/components/sections/estimate-section";
import { ServiceAreaSection } from "@/components/sections/service-area-section";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Contact Us & Request an Estimate",
  description:
    "Request an estimate for tree removal, stump grinding, land clearing, excavation, grading, drainage or pond work in White House, TN. Call (615) 970-0360.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" },
        ])}
      />
      <EstimateSection headingLevel="h1" />
      <ServiceAreaSection />
    </>
  );
}
