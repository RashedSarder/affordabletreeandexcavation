import { BadgeDollarSign, Hammer, HardHat, House, MessagesSquare, Ruler, Tractor } from "lucide-react";
import { Accent, SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { LogoLockup } from "@/components/ui/logo";
import { Topo } from "@/components/ui/topo";

const reasons = [
  {
    icon: Tractor,
    title: "Tree service and excavation under one company",
    text: "Remove it, clear it, grade it, drain it. One call instead of coordinating separate contractors.",
  },
  {
    icon: House,
    title: "Residential property solutions",
    text: "Work sized for homeowners and landowners, from a single problem tree to clearing a lot.",
  },
  {
    icon: HardHat,
    title: "Professional project execution",
    text: "Each job is planned around your property, how we can access it and what comes next for the site.",
  },
  {
    icon: Ruler,
    title: "Attention to detail",
    text: "Cleanup and haul off are part of the job, not an afterthought.",
  },
  {
    icon: MessagesSquare,
    title: "Customer-focused communication",
    text: "Talk through your project directly and know what the work involves before it begins.",
  },
  {
    icon: Hammer,
    title: "Quality workmanship",
    text: "Careful work that leaves your property safer, cleaner and more usable.",
  },
  {
    icon: BadgeDollarSign,
    title: "Value-conscious service",
    text: "Affordable is in our name. We'll talk through options that fit your project and budget.",
  },
];

export function WhyChoose() {
  return (
    <section aria-labelledby="why-heading" className="relative isolate overflow-hidden bg-forest-900 py-20 text-white lg:py-28">
      <Topo preset="c" className="-z-10 text-forest-500/15" />
      <div className="container-site grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              tone="dark"
              eyebrow="Why choose us"
              title={
                <span id="why-heading">
                  Why Choose <Accent className="text-forest-200">Affordable</Accent> Tree Service &amp; Excavation?
                </span>
              }
              intro="Most property projects don't stop at the tree line. We handle the tree work and the ground work, so your project keeps moving."
            />
            <div className="mt-10 hidden max-w-xs opacity-90 lg:block">
              <LogoLockup />
            </div>
          </div>
        </div>

        <ul className="grid gap-px overflow-hidden rounded-lg bg-white/10 sm:grid-cols-2 lg:col-span-7">
          {reasons.map((r, i) => (
            <Reveal
              as="li"
              key={r.title}
              delay={(i % 2) * 80}
              className={i === reasons.length - 1 ? "bg-forest-900 sm:col-span-2" : "bg-forest-900"}
            >
              <div className="h-full p-7 transition-colors hover:bg-forest-800 sm:p-8">
                <r.icon className="size-8 text-amber-cta" strokeWidth={1.6} aria-hidden="true" />
                <h3 className="mt-5 text-lg font-bold tracking-tight">{r.title}</h3>
                <p className="mt-2 leading-relaxed text-white/65">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
