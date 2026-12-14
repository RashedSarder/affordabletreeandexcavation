import { ClipboardList, MessageSquare, Tractor } from "lucide-react";
import { estimateCta, site } from "@/content/site";
import { estimateHref } from "@/content/services";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";

const steps = [
  {
    icon: MessageSquare,
    title: "Tell Us About Your Project",
    text: "Call or send an estimate request and explain your tree service or excavation needs. Photos help.",
  },
  {
    icon: ClipboardList,
    title: "Get Your Estimate",
    text: "Discuss your property, project requirements and available options so you know what the work involves.",
  },
  {
    icon: Tractor,
    title: "Get Your Project Moving",
    text: "Work with the team to complete the agreed tree service or excavation project.",
  },
];

export function Process({ tone = "light" }: { tone?: "light" | "sand" }) {
  return (
    <section aria-labelledby="process-heading" className={tone === "sand" ? "bg-sand/60 py-20 lg:py-28" : "bg-bone py-20 lg:py-28"}>
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="How it works"
            title={<span id="process-heading">Three simple steps to get started</span>}
          />
          <div className="flex shrink-0 flex-wrap gap-3">
            <ButtonLink href={estimateHref()}>{estimateCta}</ButtonLink>
            <ButtonLink href={site.phone.href} variant="outline-dark">
              Call {site.phone.display}
            </ButtonLink>
          </div>
        </div>

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 100} className="relative">
              <div className="relative h-full overflow-hidden rounded-lg bg-white p-8 shadow-sm ring-1 ring-black/5">
                <span
                  aria-hidden="true"
                  className="absolute -top-4 -right-1 font-display text-[7rem] leading-none font-black text-forest-600/[0.07]"
                >
                  {i + 1}
                </span>
                <span className="flex size-14 items-center justify-center rounded-full bg-forest-600 text-white">
                  <step.icon className="size-6" aria-hidden="true" />
                </span>
                <p className="eyebrow mt-6 text-forest-600">Step {i + 1}</p>
                <h3 className="mt-2 text-xl font-bold tracking-tight text-charcoal">{step.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/70">{step.text}</p>
              </div>
              {i < steps.length - 1 ? (
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 -right-4 z-10 hidden h-0.5 w-3 bg-forest-600/40 md:block"
                />
              ) : null}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
