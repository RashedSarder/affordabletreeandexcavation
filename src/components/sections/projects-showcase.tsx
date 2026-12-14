import Link from "next/link";
import { ArrowRight, ArrowUpRight, Axe, Droplets, Scissors, Shovel, Tractor, WavesHorizontal } from "lucide-react";
import { projectCategories, projects, type ProjectCategory } from "@/content/projects";
import { site } from "@/content/site";
import { ProjectGallery } from "@/components/gallery/project-gallery";
import { BeforeAfter } from "@/components/gallery/before-after";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { FacebookIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";
import { Topo } from "@/components/ui/topo";
import { cn } from "@/lib/utils";

const categoryMeta: Record<ProjectCategory, { icon: typeof Axe; href: string; text: string; tone: "tree" | "excavation" }> = {
  "tree-removal": { icon: Axe, href: "/tree-services/tree-removal", text: "Large and hazardous trees taken down and hauled off.", tone: "tree" },
  "tree-services": { icon: Scissors, href: "/tree-services", text: "Trimming, pruning, stump grinding and storm cleanup.", tone: "tree" },
  "land-clearing": { icon: Tractor, href: "/excavation/land-clearing", text: "Lots and acreage cleared and ready for what's next.", tone: "tree" },
  excavation: { icon: Shovel, href: "/excavation/excavation-site-preparation", text: "Site preparation and earthmoving for new projects.", tone: "excavation" },
  "grading-drainage": { icon: Droplets, href: "/excavation/drainage-solutions", text: "Driveways, grading and drains that move water away.", tone: "excavation" },
  ponds: { icon: WavesHorizontal, href: "/excavation/pond-construction", text: "New ponds and repairs to established ponds.", tone: "excavation" },
};

/** Shown until real project photos are added to content/projects.ts. */
function ProjectsComingSoon() {
  return (
    <div className="mt-12 grid gap-5 lg:grid-cols-12">
      <div className="relative isolate overflow-hidden rounded-lg bg-forest-800 p-8 text-white sm:p-10 lg:col-span-4">
        <Topo preset="a" className="-z-10 text-forest-500/25" />
        <FacebookIcon className="size-10 text-white" />
        <h3 className="mt-6 text-2xl font-extrabold tracking-tight">See our latest work</h3>
        <p className="mt-3 leading-relaxed text-white/75">
          Follow our Facebook page for photos and updates from recent tree removal, clearing, excavation, drainage
          and pond jobs. Project photos are being added to this gallery.
        </p>
        <ButtonLink href={site.facebook} className="mt-8">
          View Projects on Facebook <ArrowUpRight className="size-4" aria-hidden="true" />
        </ButtonLink>
      </div>
      <ul className="grid gap-px overflow-hidden rounded-lg bg-black/10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
        {projectCategories.map((c, i) => {
          const meta = categoryMeta[c.id];
          return (
            <Reveal as="li" key={c.id} delay={(i % 3) * 70} className="bg-white">
              <Link href={meta.href} className="group flex h-full flex-col p-6 transition-colors hover:bg-forest-50">
                <span
                  className={cn(
                    "flex size-11 items-center justify-center rounded-md text-white",
                    meta.tone === "tree" ? "bg-forest-600" : "bg-earth-600",
                  )}
                >
                  <meta.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="mt-5 font-display text-lg font-bold text-charcoal">{c.label}</span>
                <span className="mt-1.5 flex-1 text-[0.95rem] leading-relaxed text-ink/65">{meta.text}</span>
                <ArrowRight className="mt-4 size-4 text-forest-600 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}

export function ProjectsShowcase({ full = false }: { full?: boolean }) {
  const featured = projects.find((p) => p.before);
  return (
    <section id="projects" aria-labelledby="projects-heading" className="bg-bone py-20 lg:py-28">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            as={full ? "h1" : "h2"}
            eyebrow="Our projects"
            title={<span id="projects-heading">Tree removal, clearing &amp; excavation projects</span>}
            intro="A look at the kind of work we do around White House, TN: from large tree removals and stump grinding to land clearing, grading, drainage and ponds."
          />
          {!full && projects.length > 0 ? (
            <ButtonLink href="/projects" variant="outline-dark" className="shrink-0">
              View all projects <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          ) : null}
        </div>

        {projects.length === 0 ? (
          <ProjectsComingSoon />
        ) : (
          <>
            {featured?.before ? (
              <div className="mt-12 grid items-center gap-8 lg:grid-cols-12">
                <BeforeAfter before={featured.before} after={featured.image} title={featured.title} className="lg:col-span-8" />
                <div className="lg:col-span-4">
                  <p className="eyebrow text-forest-600">Before &amp; after</p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-charcoal">{featured.title}</h3>
                  {featured.description ? <p className="mt-3 leading-relaxed text-ink/70">{featured.description}</p> : null}
                  <p className="mt-4 text-sm text-ink/50">Drag the slider to compare.</p>
                </div>
              </div>
            ) : null}
            <div className="mt-12">
              <ProjectGallery projects={projects} limit={full ? undefined : 6} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
