import Image from "next/image";
import { Phone } from "lucide-react";
import { media } from "@/content/media";
import { estimateCta, site } from "@/content/site";
import { estimateHref } from "@/content/services";
import { ButtonLink } from "@/components/ui/button";
import { Topo } from "@/components/ui/topo";
import excavatorMark from "../../../public/brand/mark-excavator-white.png";
import treeMark from "../../../public/brand/mark-tree-white.png";

export function FinalCta({
  title = "Let's Get Your Property Project Started.",
  text = "Contact Affordable Tree Service & Excavation LLC for professional tree care, land clearing, excavation, and property improvement solutions.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="final-cta-heading" className="relative isolate overflow-hidden bg-forest-700 text-white">
      {media.finalCta ? (
        <>
          <Image src={media.finalCta.src} alt={media.finalCta.alt} fill sizes="100vw" className="-z-20 object-cover" />
          <div className="absolute inset-0 -z-10 bg-forest-950/75" />
        </>
      ) : (
        <>
          <Topo preset="b" className="-z-10 text-forest-400/25" />
          <Image
            src={treeMark}
            alt=""
            sizes="420px"
            className="absolute -bottom-10 -left-16 -z-10 hidden h-auto w-[26rem] opacity-[0.12] md:block"
          />
          <Image
            src={excavatorMark}
            alt=""
            sizes="360px"
            className="absolute -right-10 -bottom-8 -z-10 hidden h-auto w-[22rem] opacity-[0.12] md:block"
          />
        </>
      )}
      <div className="container-site py-20 text-center lg:py-28">
        <h2 id="final-cta-heading" className="mx-auto max-w-4xl text-4xl leading-[1.05] font-black tracking-tight uppercase sm:text-5xl lg:text-6xl">
          {title}
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/80 sm:text-xl">{text}</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={estimateHref()} size="lg">
            {site.freeEstimates ? estimateCta : "Request an Estimate"}
          </ButtonLink>
          <ButtonLink href={site.phone.href} variant="outline-light" size="lg">
            <Phone className="size-4" aria-hidden="true" />
            Call {site.phone.display}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
