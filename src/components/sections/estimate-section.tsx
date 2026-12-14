import { ArrowUpRight, Camera, ClipboardList, Phone } from "lucide-react";
import { locationLabel, site } from "@/content/site";
import type { ServiceCategory } from "@/content/services";
import { EstimateForm } from "@/components/forms/estimate-form";
import { Accent } from "@/components/ui/section-heading";
import { FacebookIcon, GoogleIcon } from "@/components/ui/brand-icons";
import { Topo } from "@/components/ui/topo";

export function EstimateSection({
  defaultService,
  defaultCategory,
  headingLevel = "h2",
  title = "Have a Tree or Property Project? Let's Talk.",
}: {
  defaultService?: string;
  defaultCategory?: ServiceCategory;
  headingLevel?: "h1" | "h2";
  title?: string;
}) {
  const H = headingLevel;
  return (
    <section id="estimate" aria-labelledby="estimate-heading" className="relative isolate overflow-hidden bg-forest-900 py-20 lg:py-28">
      <Topo preset="a" className="-z-10 text-forest-500/15" />
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-14">
        <div className="text-white lg:col-span-5">
          <p className="eyebrow flex items-center gap-3 text-amber-cta">
            <span aria-hidden="true" className="h-0.5 w-8 bg-amber-cta" />
            Request an estimate
          </p>
          <H id="estimate-heading" className="mt-4 text-[2rem] leading-[1.08] font-extrabold tracking-tight sm:text-[2.6rem] lg:text-5xl">
            {title.includes("Let's Talk.") ? (
              <>
                {title.replace("Let's Talk.", "")}
                <Accent className="text-forest-200">Let&rsquo;s Talk.</Accent>
              </>
            ) : (
              title
            )}
          </H>
          <p className="mt-5 text-lg leading-relaxed text-white/75">
            From tree removal to excavation and drainage solutions, tell us what you need and request an estimate.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-forest-700 text-amber-cta">
                <ClipboardList className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display font-bold">Tell us about the job</span>
                <span className="text-white/65">Choose tree services or excavation, then describe what needs doing.</span>
              </span>
            </li>
            <li className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-md bg-forest-700 text-amber-cta">
                <Camera className="size-5" aria-hidden="true" />
              </span>
              <span>
                <span className="block font-display font-bold">Add a few photos</span>
                <span className="text-white/65">Pictures of the trees or area help us understand the work.</span>
              </span>
            </li>
          </ul>

          <div className="mt-10 rounded-lg border border-white/10 bg-forest-950/50 p-6">
            <p className="text-sm text-white/60">Rather talk it through?</p>
            <a href={site.phone.href} className="mt-1 flex items-center gap-3 font-display text-3xl font-black hover:text-amber-cta">
              <Phone className="size-6 text-amber-cta" aria-hidden="true" />
              {site.phone.display}
            </a>
            <p className="mt-1 text-sm text-white/50">Based in {locationLabel}</p>
            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/10 pt-5 text-sm">
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                <FacebookIcon className="size-4" /> Facebook <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
              <a href={site.googleMaps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-white/80 hover:text-white">
                <GoogleIcon className="size-4" /> Google Maps <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <EstimateForm defaultService={defaultService} defaultCategory={defaultCategory} />
        </div>
      </div>
    </section>
  );
}
