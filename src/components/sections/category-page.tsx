import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories, excavationServices, treeServices, type ServiceCategory } from "@/content/services";
import { PageHero } from "./page-hero";
import { Process } from "./process";
import { EstimateSection } from "./estimate-section";
import { ServiceCard } from "@/components/ui/service-card";
import { ServiceHelpCard } from "@/components/ui/service-help-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { MediaFrame } from "@/components/ui/media-frame";
import { media } from "@/content/media";
import { cn } from "@/lib/utils";

const copy: Record<ServiceCategory, { heroTitle: string; intro: string; listTitle: string; crossTitle: string; crossText: string }> = {
  tree: {
    heroTitle: "Tree Service in White House, TN",
    intro:
      "Tree removal, trimming and pruning, stump grinding, storm cleanup and lot clearing for homes and land in White House, Tennessee and surrounding communities, with haul off included in the job.",
    listTitle: "Our tree services",
    crossTitle: "Need the ground ready after the trees are gone?",
    crossText:
      "Because we also do excavation, the same company can take your property from tree removal to land clearing, grading and drainage.",
  },
  excavation: {
    heroTitle: "Excavation Contractor in White House, TN",
    intro:
      "Excavation and site preparation, land clearing, grading and driveway preparation, drainage solutions and pond construction for properties in White House, Tennessee and surrounding communities.",
    listTitle: "Our excavation services",
    crossTitle: "Trees in the way of your project?",
    crossText:
      "We handle tree removal, stump grinding and lot clearing too, so clearing and groundwork don't need separate contractors.",
  },
};

export function CategoryPage({ category }: { category: ServiceCategory }) {
  const cat = categories[category];
  const other = categories[category === "tree" ? "excavation" : "tree"];
  const list = category === "tree" ? treeServices : excavationServices;
  const c = copy[category];
  const dark = category === "excavation";

  return (
    <>
      <PageHero
        eyebrow={cat.eyebrow}
        title={c.heroTitle}
        intro={c.intro}
        crumbs={[{ name: cat.label, href: cat.href }]}
        tone={category}
        photo={category === "tree" ? media.treeFeature : media.excavationFeature}
      />

      <section aria-labelledby="list-heading" className={cn("py-20 lg:py-24", dark ? "bg-[#211a15]" : "bg-bone")}>
        <div className="container-site">
          <SectionHeading
            tone={dark ? "dark" : "light"}
            eyebrow={cat.label}
            title={<span id="list-heading">{c.listTitle}</span>}
            intro={cat.description}
          />
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:gap-6">
            {list.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={(i % 3) * 80}>
                <ServiceCard service={s} index={i} dark={dark} />
              </Reveal>
            ))}
            {list.length % 3 !== 0 ? (
              <Reveal as="li" delay={(list.length % 3) * 80} className={list.length % 3 === 1 ? "lg:col-span-2" : undefined}>
                <ServiceHelpCard dark={dark} />
              </Reveal>
            ) : null}
          </ul>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-20">
        <div className="container-site">
          <div className="grid overflow-hidden rounded-lg bg-forest-50 ring-1 ring-black/5 md:grid-cols-12">
            <MediaFrame
              tone={category === "tree" ? "excavation" : "tree"}
              photo={category === "tree" ? media.excavationFeature : media.treeFeature}
              className="min-h-56 md:col-span-4"
              sizes="(min-width: 768px) 33vw, 100vw"
            />
            <div className="p-8 sm:p-10 md:col-span-8">
              <p className="eyebrow text-forest-600">Also from us &middot; {other.label}</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-charcoal">{c.crossTitle}</h2>
              <p className="mt-3 max-w-2xl text-lg leading-relaxed text-ink/70">{c.crossText}</p>
              <Link
                href={other.href}
                className="mt-6 inline-flex items-center gap-2 font-display text-sm font-bold tracking-wider text-forest-700 uppercase hover:text-forest-500"
              >
                Explore {other.label.toLowerCase()} <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Process />
      <EstimateSection defaultCategory={category} />
    </>
  );
}
