import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight, Phone } from "lucide-react";
import type { Photo } from "@/content/media";
import { estimateCta, site } from "@/content/site";
import { estimateHref } from "@/content/services";
import { ButtonLink } from "@/components/ui/button";
import { MediaFrame } from "@/components/ui/media-frame";
import { Topo } from "@/components/ui/topo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { cn } from "@/lib/utils";

export interface Crumb {
  name: string;
  href: string;
}

export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  tone = "tree",
  photo,
  estimateService,
  visual = true,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  tone?: "tree" | "excavation";
  photo?: Photo | null;
  estimateService?: string;
  visual?: boolean;
  children?: ReactNode;
}) {
  const all = [{ name: "Home", href: "/" }, ...crumbs];
  const excavation = tone === "excavation";
  return (
    <section className={cn("relative isolate overflow-hidden text-white", excavation ? "bg-[#241c16]" : "bg-forest-950")}>
      <JsonLd data={breadcrumbSchema(all)} />
      <Topo preset={excavation ? "b" : "a"} className={cn("-z-10", excavation ? "text-earth-400/15" : "text-forest-500/20")} />
      <div className={cn("container-site grid items-center gap-10 py-14 sm:py-16 lg:py-20", visual && "lg:grid-cols-12")}>
        <div className={visual ? "lg:col-span-7" : "max-w-3xl"}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/55">
              {all.map((c, i) => (
                <li key={c.href} className="flex items-center gap-1.5">
                  {i > 0 ? <ChevronRight className="size-3.5" aria-hidden="true" /> : null}
                  {i === all.length - 1 ? (
                    <span aria-current="page" className="text-white/85">
                      {c.name}
                    </span>
                  ) : (
                    <Link href={c.href} className="hover:text-white">
                      {c.name}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <p className={cn("eyebrow mt-8 flex items-center gap-3", "text-amber-cta")}>
            <span aria-hidden="true" className="h-0.5 w-8 bg-amber-cta" />
            {eyebrow}
          </p>
          <h1 className="mt-4 text-4xl leading-[1.04] font-black tracking-tight uppercase sm:text-5xl lg:text-[3.6rem]">{title}</h1>
          {intro ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 sm:text-xl">{intro}</p> : null}
          {children ?? (
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={estimateHref(estimateService)} size="lg">
                {estimateCta}
              </ButtonLink>
              <ButtonLink href={site.phone.href} variant="outline-light" size="lg">
                <Phone className="size-4" aria-hidden="true" />
                Call {site.phone.display}
              </ButtonLink>
            </div>
          )}
        </div>
        {visual ? (
          <div className="hidden lg:col-span-5 lg:block">
            <MediaFrame
              photo={photo}
              tone={tone}
              topoPreset="c"
              priority
              className="aspect-[4/3.4] rounded-lg shadow-2xl shadow-black/40 ring-1 ring-white/10"
              sizes="40vw"
            />
          </div>
        ) : null}
      </div>
    </section>
  );
}
