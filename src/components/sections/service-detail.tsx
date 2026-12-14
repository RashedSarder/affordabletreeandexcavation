import Link from "next/link";
import { ArrowRight, Check, CircleCheck, Phone } from "lucide-react";
import { media } from "@/content/media";
import { reviews } from "@/content/reviews";
import { estimateCta, site } from "@/content/site";
import { categories, estimateHref, serviceHref, services, type Service } from "@/content/services";
import { PageHero } from "./page-hero";
import { Process } from "./process";
import { EstimateSection } from "./estimate-section";
import { ButtonLink } from "@/components/ui/button";
import { ServiceCard } from "@/components/ui/service-card";
import { Stars } from "@/components/ui/stars";
import { GoogleIcon } from "@/components/ui/brand-icons";
import { JsonLd } from "@/components/seo/json-ld";
import { serviceSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

export function ServiceDetail({ service }: { service: Service }) {
  const cat = categories[service.category];
  const siblings = services.filter((s) => s.category === service.category && s.slug !== service.slug);
  const related = siblings.slice(0, 3);
  const review = reviews.find((r) => r.tags?.includes(service.slug));
  const excavation = service.category === "excavation";

  return (
    <>
      <JsonLd data={serviceSchema(service)} />
      <PageHero
        eyebrow={`${cat.label} · White House, TN`}
        title={service.title}
        intro={service.intro}
        crumbs={[
          { name: cat.label, href: cat.href },
          { name: service.title, href: serviceHref(service) },
        ]}
        tone={service.category}
        photo={media.services[service.slug]}
        estimateService={service.slug}
      />

      <section className="bg-bone py-16 lg:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-12">
          <article className="lg:col-span-7 xl:col-span-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-charcoal sm:text-4xl">
              {service.title} in White House, TN
            </h2>
            <div className="prose-site mt-6 max-w-3xl text-lg leading-relaxed text-ink/80">
              {service.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              <div className="rounded-lg bg-white p-7 shadow-sm ring-1 ring-black/5">
                <h3 className="text-lg font-bold text-charcoal">When customers call us</h3>
                <ul className="mt-4 space-y-3">
                  {service.situations.map((s) => (
                    <li key={s} className="flex gap-3 text-ink/80">
                      <CircleCheck className={cn("mt-0.5 size-5 shrink-0", excavation ? "text-earth-500" : "text-forest-600")} aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={cn("rounded-lg p-7 text-white", excavation ? "bg-earth-700" : "bg-forest-700")}>
                <h3 className="text-lg font-bold">What the work can include</h3>
                <ul className="mt-4 space-y-3">
                  {service.scope.map((s) => (
                    <li key={s} className="flex gap-3 text-white/90">
                      <Check className="mt-0.5 size-5 shrink-0 text-amber-cta" aria-hidden="true" />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {review ? (
              <figure className="mt-12 rounded-lg border-l-4 border-amber-cta bg-white p-7 shadow-sm">
                <Stars value={review.rating} />
                <blockquote className="mt-3 font-serif text-xl leading-snug text-charcoal italic">&ldquo;{review.text}&rdquo;</blockquote>
                <figcaption className="mt-3 text-sm text-ink/60">
                  {review.author} &middot; {review.source} review
                </figcaption>
              </figure>
            ) : null}
          </article>

          <aside className="lg:col-span-5 xl:col-span-4">
            <div className="space-y-5 lg:sticky lg:top-28">
              <div className="rounded-lg bg-white p-7 shadow-sm ring-1 ring-black/5">
                <p className="eyebrow text-forest-600">Get started</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-charcoal">Need {service.title.toLowerCase()}?</h2>
                <p className="mt-2 text-ink/70">Tell us about your property and we&rsquo;ll talk through the work and your options.</p>
                <div className="mt-6 grid gap-3">
                  <ButtonLink href={estimateHref(service.slug)} size="lg">
                    {estimateCta}
                  </ButtonLink>
                  <ButtonLink href={site.phone.href} variant="outline-dark" size="lg">
                    <Phone className="size-4" aria-hidden="true" /> {site.phone.display}
                  </ButtonLink>
                </div>
                <a
                  href={site.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 flex items-center gap-3 border-t border-black/5 pt-5 text-sm text-ink/70 hover:text-charcoal"
                >
                  <GoogleIcon className="size-5" />
                  <Stars size={14} />
                  <span>
                    {site.rating.value.toFixed(1)} &middot; {site.rating.count} Google reviews
                  </span>
                </a>
              </div>

              <nav aria-label={`Other ${cat.label.toLowerCase()}`} className="rounded-lg bg-white p-7 shadow-sm ring-1 ring-black/5">
                <h2 className="font-display text-base font-bold text-charcoal">More {cat.label.toLowerCase()}</h2>
                <ul className="mt-3 divide-y divide-black/5">
                  {siblings.map((s) => (
                    <li key={s.slug}>
                      <Link href={serviceHref(s)} className="group flex items-center justify-between gap-3 py-2.5 text-ink/80 hover:text-forest-700">
                        <span className="flex items-center gap-3">
                          <s.icon className="size-4 text-forest-600" aria-hidden="true" />
                          {s.title}
                        </span>
                        <ArrowRight className="size-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="related-heading" className={cn("py-16 lg:py-24", excavation ? "bg-[#211a15]" : "bg-white")}>
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <h2 id="related-heading" className={cn("text-3xl font-extrabold tracking-tight", excavation ? "text-white" : "text-charcoal")}>
              Related {cat.label.toLowerCase()}
            </h2>
            <Link
              href={cat.href}
              className={cn(
                "inline-flex items-center gap-2 font-display text-sm font-bold tracking-wider uppercase",
                excavation ? "text-amber-cta" : "text-forest-700",
              )}
            >
              All {cat.label.toLowerCase()} <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((s) => (
              <li key={s.slug}>
                <ServiceCard service={s} index={services.filter((x) => x.category === s.category).indexOf(s)} dark={excavation} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Process />
      <EstimateSection defaultService={service.slug} />
    </>
  );
}
