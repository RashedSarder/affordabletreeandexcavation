import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, UserRound } from "lucide-react";
import { media } from "@/content/media";
import { locationLabel, site } from "@/content/site";
import { categories, excavationServices, serviceHref, treeServices } from "@/content/services";
import { PageHero } from "@/components/sections/page-hero";
import { WhyChoose } from "@/components/sections/why-choose";
import { Process } from "@/components/sections/process";
import { FinalCta } from "@/components/sections/final-cta";
import { LogoLockup } from "@/components/ui/logo";
import { Topo } from "@/components/ui/topo";
import { FacebookIcon, GoogleIcon } from "@/components/ui/brand-icons";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Affordable Tree Service & Excavation LLC is a tree service and excavation company based in White House, Tennessee, owned by Michael Cox.",
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Tree service & excavation, rooted in White House, TN"
        intro="We're a White House, Tennessee company that handles both the trees and the ground work, so property owners have one number to call from the first cut to the final grade."
        crumbs={[{ name: "About Us", href: "/about" }]}
        visual={false}
      />

      <section className="bg-bone py-20 lg:py-28">
        <div className="container-site grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="eyebrow text-forest-600">Who we are</p>
            <h2 className="mt-3 text-[2rem] leading-[1.08] font-extrabold tracking-tight text-charcoal sm:text-[2.6rem]">
              One company for the trees and the ground beneath them
            </h2>
            <div className="prose-site mt-6 text-lg leading-relaxed text-ink/80">
              <p>
                {site.name} is a tree service and excavation company based in {site.address.locality},{" "}
                {site.address.regionName}, owned by {site.owner}.
              </p>
              <p>
                Our logo sums up the day-to-day work: <strong>{site.logoTagline.join(", ").replace(/, ([^,]*)$/, " and $1")}</strong>.
                On the tree side, that means removing unwanted and hazardous trees, trimming and pruning, grinding stumps
                and cleaning up after storms. On the excavation side, it means clearing land, preparing sites, grading,
                solving drainage problems and building and repairing ponds.
              </p>
              <p>
                Property projects rarely stop at the tree line. Having both capabilities under one company means a lot
                can go from overgrown to cleared, graded and draining properly without coordinating separate contractors.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6">
            {media.about ? (
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-xl">
                <Image src={media.about.src} alt={media.about.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
              </div>
            ) : (
              <div className="relative isolate overflow-hidden rounded-lg bg-forest-600 px-10 py-16 shadow-xl sm:px-16">
                <Topo preset="c" className="-z-10 text-forest-400/25" />
                <LogoLockup className="mx-auto max-w-md" />
              </div>
            )}

            <dl className="mt-5 grid gap-px overflow-hidden rounded-lg bg-black/10 sm:grid-cols-2">
              {[
                { icon: UserRound, label: "Owner", value: site.owner },
                { icon: MapPin, label: "Based in", value: `${locationLabel} ${site.address.postalCode}` },
                {
                  icon: Phone,
                  label: "Phone",
                  value: (
                    <a href={site.phone.href} className="hover:text-forest-700">
                      {site.phone.display}
                    </a>
                  ),
                },
                {
                  icon: FacebookIcon,
                  label: "Online",
                  value: (
                    <span className="flex gap-4">
                      <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-forest-700">
                        Facebook
                      </a>
                      <a href={site.googleMaps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-forest-700">
                        <GoogleIcon className="size-3.5" /> Google
                      </a>
                    </span>
                  ),
                },
              ].map((item) => (
                <div key={item.label} className="flex gap-3 bg-white p-5">
                  <item.icon className="mt-0.5 size-4 shrink-0 text-forest-600" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-ink/50 uppercase">{item.label}</dt>
                    <dd className="mt-0.5 font-display font-bold text-charcoal">{item.value}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section aria-labelledby="what-heading" className="bg-white py-20 lg:py-24">
        <div className="container-site">
          <h2 id="what-heading" className="text-[2rem] leading-[1.08] font-extrabold tracking-tight text-charcoal sm:text-[2.6rem]">
            What we do
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {(
              [
                ["tree", treeServices, "bg-forest-700"],
                ["excavation", excavationServices, "bg-earth-700"],
              ] as const
            ).map(([key, list, bg]) => (
              <div key={key} className={`rounded-lg ${bg} p-8 text-white sm:p-10`}>
                <h3 className="text-2xl font-extrabold tracking-tight uppercase">{categories[key].label}</h3>
                <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                  {list.map((s) => (
                    <li key={s.slug}>
                      <Link href={serviceHref(s)} className="flex items-center gap-2.5 text-white/85 hover:text-white hover:underline">
                        <s.icon className="size-4 shrink-0 text-amber-cta" aria-hidden="true" />
                        {s.title}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href={categories[key].href}
                  className="mt-8 inline-flex items-center gap-2 font-display text-sm font-bold tracking-wider text-amber-cta uppercase"
                >
                  View {categories[key].label.toLowerCase()} <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChoose />
      <Process />
      <FinalCta />
    </>
  );
}
