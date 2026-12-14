import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { media } from "@/content/media";
import { estimateCta, ratingLabel, reviewCountLabel, site } from "@/content/site";
import { categories, estimateHref, excavationServices, serviceHref, treeServices, type Service } from "@/content/services";
import { ButtonLink } from "@/components/ui/button";
import { GoogleIcon } from "@/components/ui/brand-icons";
import { Stars } from "@/components/ui/stars";
import { Topo } from "@/components/ui/topo";
import { Accent } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import treeMark from "../../../public/brand/mark-tree-white.png";
import excavatorMark from "../../../public/brand/mark-excavator-white.png";

function CapabilityCard({
  tone,
  items,
  className,
}: {
  tone: "tree" | "excavation";
  items: Service[];
  className?: string;
}) {
  const cat = categories[tone];
  const isTree = tone === "tree";
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-lg p-6 shadow-2xl shadow-black/40 ring-1 ring-white/10 sm:p-7",
        isTree ? "bg-forest-700" : "bg-earth-700",
        className,
      )}
    >
      <Topo preset={isTree ? "a" : "b"} className={isTree ? "text-forest-400/20" : "text-earth-300/20"} />
      <Image
        src={isTree ? treeMark : excavatorMark}
        alt=""
        sizes="160px"
        className="absolute -right-4 -bottom-6 -z-10 h-auto w-36 opacity-20 sm:w-40"
      />
      <p className="eyebrow text-white/70">{isTree ? "01" : "02"}</p>
      <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white uppercase">{cat.label}</h2>
      <ul className="mt-4 space-y-1.5">
        {items.map((s) => (
          <li key={s.slug}>
            <Link
              href={serviceHref(s)}
              className="group flex items-center gap-2 text-[0.95rem] text-white/85 transition-colors hover:text-white"
            >
              <s.icon className="size-4 shrink-0 text-amber-cta" aria-hidden="true" />
              <span className="underline-offset-4 group-hover:underline">{s.title}</span>
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={cat.href}
        className="mt-5 inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-wider text-amber-cta uppercase hover:text-amber-cta-hover"
      >
        All {cat.label.toLowerCase()} <ArrowUpRight className="size-4" aria-hidden="true" />
      </Link>
    </div>
  );
}

const heroExcavation = ["excavation-site-preparation", "grading-driveway-preparation", "drainage-solutions", "pond-construction"]
  .map((slug) => excavationServices.find((s) => s.slug === slug))
  .filter((s): s is Service => Boolean(s));

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 text-white">
      {media.hero ? (
        <>
          <Image src={media.hero.src} alt={media.hero.alt} fill preload sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-950 via-forest-950/85 to-forest-950/30" />
        </>
      ) : (
        <>
          <Topo preset="a" className="-z-10 text-forest-500/25" />
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_80%_20%,rgba(74,110,60,0.35),transparent_55%)]" />
        </>
      )}

      <div className="container-site grid items-center gap-12 pt-14 pb-16 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pt-24 lg:pb-24">
        <div className="lg:col-span-7">
          <p className="eyebrow flex items-center gap-3 text-amber-cta">
            <span aria-hidden="true" className="h-0.5 w-8 bg-amber-cta" />
            White House, TN &middot; Tree Service + Excavation
          </p>
          <h1 className="mt-6 text-[2.5rem] leading-[1.02] font-black tracking-tight uppercase sm:text-6xl xl:text-[4.4rem]">
            From Tree Removal to Ground Preparation,{" "}
            <Accent className="block pt-2 text-[0.82em] text-forest-200 normal-case">We&rsquo;ve Got Your Property Covered.</Accent>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/75 sm:text-xl">
            Professional tree services and excavation solutions in White House, TN, and surrounding communities. Let us
            help transform your property with dependable, quality-focused work.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={estimateHref()} size="lg">
              {estimateCta}
            </ButtonLink>
            <ButtonLink href={site.phone.href} variant="outline-light" size="lg">
              <Phone className="size-4" aria-hidden="true" />
              Call {site.phone.display}
            </ButtonLink>
          </div>
          <a
            href={site.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-9 inline-flex flex-wrap items-center gap-x-3 gap-y-1 rounded-md border border-white/10 bg-white/5 px-4 py-3 transition-colors hover:border-white/25"
          >
            <GoogleIcon className="size-5" />
            <Stars size={16} />
            <span className="text-sm font-semibold text-white">
              {ratingLabel} <span className="px-1 text-white/40">|</span> {reviewCountLabel}
            </span>
            <ArrowUpRight className="size-4 text-white/50 transition-colors group-hover:text-white" aria-hidden="true" />
          </a>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-0">
          <CapabilityCard tone="tree" items={treeServices.slice(0, 4)} className="lg:mr-14" />
          <CapabilityCard
            tone="excavation"
            items={heroExcavation}
            className="lg:-mt-6 lg:ml-14"
          />
        </div>
      </div>

      {/* The services line from the company's own logo */}
      <div className="border-t border-white/10 bg-forest-900">
        <ul className="container-site flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-4 font-display text-xs font-bold tracking-[0.22em] text-white/70 uppercase sm:justify-between sm:text-[0.8rem]">
          {[...site.logoTagline, "Land Clearing", "Drainage", "Ponds"].map((t) => (
            <li key={t} className="flex items-center gap-6">
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
