import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { categories, excavationServices, treeServices, type ServiceCategory } from "@/content/services";
import { ServiceCard } from "@/components/ui/service-card";
import { ServiceHelpCard } from "@/components/ui/service-help-card";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Topo } from "@/components/ui/topo";
import { cn } from "@/lib/utils";
import treeMark from "../../../public/brand/mark-tree-white.png";
import excavatorMark from "../../../public/brand/mark-excavator-white.png";

function CategoryBlock({ category }: { category: ServiceCategory }) {
  const cat = categories[category];
  const list = category === "tree" ? treeServices : excavationServices;
  const dark = category === "excavation";

  return (
    <section
      id={category === "tree" ? "tree-services" : "excavation-services"}
      aria-labelledby={`${category}-heading`}
      className={cn("relative isolate overflow-hidden py-20 lg:py-28", dark ? "bg-[#211a15] text-white" : "bg-bone")}
    >
      {dark ? <Topo preset="b" className="-z-10 text-earth-400/10" /> : null}
      <div className="container-site">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex items-center gap-4">
              <span
                className={cn(
                  "flex size-16 shrink-0 items-center justify-center rounded-lg p-2.5",
                  dark ? "bg-earth-600" : "bg-forest-600",
                )}
              >
                <Image src={dark ? excavatorMark : treeMark} alt="" sizes="48px" className="h-full w-auto" />
              </span>
              <p className={cn("eyebrow", dark ? "text-amber-cta" : "text-forest-600")}>
                Category {dark ? "02" : "01"} &middot; {cat.eyebrow}
              </p>
            </div>
            <h2
              id={`${category}-heading`}
              className={cn(
                "mt-6 text-[2rem] leading-[1.08] font-extrabold tracking-tight sm:text-[2.6rem] lg:text-5xl",
                dark ? "text-white" : "text-charcoal",
              )}
            >
              {cat.title}
            </h2>
            <p className={cn("mt-5 max-w-2xl text-lg leading-relaxed", dark ? "text-white/70" : "text-ink/75")}>
              {cat.description}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <ButtonLink href={cat.href} variant={dark ? "outline-light" : "outline-dark"}>
              All {cat.label.toLowerCase()} <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </div>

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
  );
}

export function ServicesOverview() {
  return (
    <div id="services">
      <CategoryBlock category="tree" />
      <CategoryBlock category="excavation" />
    </div>
  );
}

export { CategoryBlock };
