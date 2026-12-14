import { ArrowUpRight, MapPin } from "lucide-react";
import { serviceAreas } from "@/content/areas";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { AreaChecker } from "./area-checker";

export function ServiceAreaSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <section id="service-area" aria-labelledby="area-heading" className="bg-sand/60 py-20 lg:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <SectionHeading
            as={headingLevel}
            eyebrow="Service area"
            title={<span id="area-heading">Tree service &amp; excavation in White House, TN</span>}
            intro="We're based in White House, Tennessee and take on tree service and excavation projects in White House and surrounding communities."
          />

          <ul className="mt-8 flex flex-wrap gap-2">
            {serviceAreas.map((a) => (
              <li
                key={a.name}
                className="inline-flex items-center gap-2 rounded-full bg-forest-700 px-4 py-2 font-display text-sm font-bold text-white"
              >
                <MapPin className="size-4 text-amber-cta" aria-hidden="true" />
                {a.name}, {a.state}
                {a.primary ? <span className="text-xs font-semibold text-white/60">Home base</span> : null}
              </li>
            ))}
            <li className="inline-flex items-center rounded-full border border-dashed border-forest-700/40 px-4 py-2 text-sm font-semibold text-forest-800">
              + surrounding communities
            </li>
          </ul>

          <div className="mt-8">
            <AreaChecker />
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative h-full min-h-[22rem] overflow-hidden rounded-lg bg-forest-100 shadow-sm ring-1 ring-black/5 lg:min-h-[32rem]">
            <iframe
              title="Map of White House, Tennessee: Affordable Tree Service & Excavation service area"
              src={site.mapEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
            />
          </div>
          <a
            href={site.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-forest-700 hover:underline"
          >
            Open our Google Maps listing <ArrowUpRight className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
