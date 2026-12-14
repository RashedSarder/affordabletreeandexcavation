import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { media } from "@/content/media";
import { categories } from "@/content/services";
import { MediaFrame } from "@/components/ui/media-frame";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

const sides = [
  {
    tone: "tree" as const,
    photo: media.treeFeature,
    title: "Tree Work",
    points: ["Removal of unwanted and hazardous trees", "Trimming, pruning and stump grinding", "Storm cleanup and haul off"],
  },
  {
    tone: "excavation" as const,
    photo: media.excavationFeature,
    title: "Ground Work",
    points: ["Land clearing and site preparation", "Grading and driveway preparation", "Drainage solutions and ponds"],
  },
];

export function SplitSolutions() {
  return (
    <section aria-labelledby="solutions-heading" className="bg-white py-20 lg:py-28">
      <div className="container-site">
        <SectionHeading
          align="center"
          eyebrow="One company, more solutions"
          title={
            <span id="solutions-heading">
              More Than Tree Work. <Accent className="text-forest-600">Complete Property Solutions.</Accent>
            </span>
          }
          intro="Whether you need unwanted trees removed, land cleared, ground prepared, or drainage improved, Affordable Tree Service & Excavation LLC offers multiple solutions to help move your property project forward."
        />

        <div className="relative mt-14 grid gap-5 lg:grid-cols-2 lg:gap-0">
          {sides.map((side, i) => {
            const cat = categories[side.tone];
            return (
              <Reveal key={side.tone} delay={i * 120}>
                <div
                  className={cn(
                    "group relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-lg text-white sm:min-h-[32rem] lg:min-h-[36rem]",
                    i === 0 ? "lg:rounded-r-none" : "lg:rounded-l-none",
                  )}
                >
                  <div className="absolute inset-0 -z-10 transition-transform duration-700 group-hover:scale-[1.03]">
                    <MediaFrame
                      photo={side.photo}
                      tone={side.tone}
                      topoPreset={i === 0 ? "a" : "b"}
                      className="h-full w-full"
                      markClassName={side.photo ? undefined : "w-[28%] max-w-48 -translate-y-36"}
                      sizes="(min-width: 1024px) 50vw, 100vw"
                    />
                  </div>
                  <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className={cn("p-7 sm:p-10", i === 0 ? "lg:pr-16" : "lg:pl-16")}>
                    <p className="eyebrow text-amber-cta">{cat.label}</p>
                    <h3 className="mt-2 text-3xl font-extrabold tracking-tight uppercase sm:text-4xl">{side.title}</h3>
                    <ul className="mt-5 space-y-2">
                      {side.points.map((p) => (
                        <li key={p} className="flex items-start gap-2.5 text-white/90">
                          <Check className="mt-1 size-4 shrink-0 text-amber-cta" aria-hidden="true" />
                          {p}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={cat.href}
                      className="mt-7 inline-flex items-center gap-2 font-display text-sm font-bold tracking-wider text-white uppercase underline-offset-4 hover:underline"
                    >
                      Explore {cat.label.toLowerCase()} <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            );
          })}
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 hidden size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-amber-cta font-serif text-3xl text-charcoal italic shadow-xl ring-8 ring-white lg:flex"
          >
            +
          </span>
        </div>
      </div>
    </section>
  );
}
