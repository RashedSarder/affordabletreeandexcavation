import { Phone } from "lucide-react";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button";
import { Topo } from "@/components/ui/topo";

export default function NotFound() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-950 py-28 text-center text-white lg:py-36">
      <Topo preset="c" className="-z-10 text-forest-500/20" />
      <div className="container-site">
        <p className="eyebrow text-amber-cta">Page not found</p>
        <h1 className="mx-auto mt-4 max-w-2xl text-4xl font-black tracking-tight uppercase sm:text-5xl">
          Looks like this path got cleared.
        </h1>
        <p className="mx-auto mt-5 max-w-lg text-lg text-white/70">
          The page you&rsquo;re looking for doesn&rsquo;t exist. Head back home or give us a call.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Back to home
          </ButtonLink>
          <ButtonLink href={site.phone.href} variant="outline-light" size="lg">
            <Phone className="size-4" aria-hidden="true" /> {site.phone.display}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
