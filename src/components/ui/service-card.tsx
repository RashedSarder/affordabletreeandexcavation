import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { media } from "@/content/media";
import { estimateCta, site } from "@/content/site";
import { estimateHref, serviceHref, type Service } from "@/content/services";
import { MediaFrame } from "./media-frame";
import { cn } from "@/lib/utils";

/**
 * Service card. Shows the service photo when one has been added in
 * content/media.ts; otherwise leads with the service icon.
 */
export function ServiceCard({ service, index, dark }: { service: Service; index: number; dark?: boolean }) {
  const photo = media.services[service.slug];
  const ctaLabel = site.freeEstimates ? estimateCta : "Request an Estimate";
  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-lg transition-[transform,box-shadow] duration-300 hover:-translate-y-1",
        dark
          ? "bg-white/[0.04] ring-1 ring-white/10 hover:shadow-2xl hover:shadow-black/40 hover:ring-white/20"
          : "bg-white shadow-sm ring-1 ring-black/5 hover:shadow-xl hover:shadow-forest-900/10",
      )}
    >
      {photo ? (
        <MediaFrame photo={photo} tone={service.category} className="aspect-[16/10]" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
      ) : null}

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between">
          <span
            className={cn(
              "flex size-12 items-center justify-center rounded-md transition-colors",
              dark
                ? "bg-earth-500/25 text-amber-cta group-hover:bg-amber-cta group-hover:text-charcoal"
                : "bg-forest-50 text-forest-600 group-hover:bg-forest-600 group-hover:text-white",
            )}
          >
            <service.icon className="size-6" aria-hidden="true" />
          </span>
          <span className={cn("font-display text-sm font-bold", dark ? "text-white/25" : "text-black/15")}>
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>

        <h3 className={cn("mt-5 text-xl font-bold tracking-tight", dark ? "text-white" : "text-charcoal")}>
          <Link href={serviceHref(service)} className="after:absolute after:inset-0 focus-visible:outline-none">
            {service.title}
          </Link>
        </h3>
        <p className={cn("mt-2.5 flex-1 leading-relaxed", dark ? "text-white/65" : "text-ink/70")}>{service.short}</p>

        <div className="relative z-10 mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t pt-5 text-sm font-semibold border-current/10">
          <Link
            href={estimateHref(service.slug)}
            className={cn(
              "inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-wider uppercase",
              dark ? "text-amber-cta hover:text-amber-cta-hover" : "text-forest-700 hover:text-forest-500",
            )}
          >
            {ctaLabel}
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <span className={cn("text-xs", dark ? "text-white/45" : "text-ink/45")}>Learn more</span>
        </div>
      </div>
    </article>
  );
}
