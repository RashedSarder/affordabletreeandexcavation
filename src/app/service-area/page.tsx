import type { Metadata } from "next";
import Link from "next/link";
import { services, serviceHref } from "@/content/services";
import { ServiceAreaSection } from "@/components/sections/service-area-section";
import { FinalCta } from "@/components/sections/final-cta";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Service Area: White House, TN & Surrounding Communities",
  description:
    "Affordable Tree Service & Excavation is based in White House, Tennessee and serves White House and surrounding communities. Check whether we serve your property.",
  alternates: { canonical: "/service-area" },
  openGraph: { url: "/service-area" },
};

export default function ServiceAreaPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", href: "/" },
          { name: "Service Area", href: "/service-area" },
        ])}
      />
      <ServiceAreaSection headingLevel="h1" />
      <section aria-labelledby="local-services-heading" className="bg-white py-16 lg:py-20">
        <div className="container-site">
          <h2 id="local-services-heading" className="text-2xl font-extrabold tracking-tight text-charcoal sm:text-3xl">
            Services available in White House, TN
          </h2>
          <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={serviceHref(s)} className="flex items-center gap-3 text-ink/80 hover:text-forest-700 hover:underline">
                  <s.icon className="size-4 shrink-0 text-forest-600" aria-hidden="true" />
                  {s.title} in White House, TN
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FinalCta />
    </>
  );
}
