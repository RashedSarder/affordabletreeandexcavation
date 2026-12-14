import type { Metadata } from "next";
import { ReviewsSection } from "@/components/sections/reviews-section";
import { Process } from "@/components/sections/process";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Customer Reviews",
  description: `Affordable Tree Service & Excavation is rated ${site.rating.value.toFixed(1)} stars from ${site.rating.count} Google reviews. Read what customers in White House, TN say.`,
  alternates: { canonical: "/reviews" },
  openGraph: { url: "/reviews" },
};

export default function ReviewsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Reviews", href: "/reviews" },
        ])}
      />
      <ReviewsSection limit={100} headingLevel="h1" />
      <Process tone="sand" />
      <FinalCta />
    </>
  );
}
