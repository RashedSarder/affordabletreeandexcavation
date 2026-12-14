import Link from "next/link";
import { Phone } from "lucide-react";
import { site } from "@/content/site";
import { estimateHref } from "@/content/services";
import { cn } from "@/lib/utils";

/** Fills the last slot of a service grid: for visitors unsure which service they need. */
export function ServiceHelpCard({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <div
      className={cn(
        "flex h-full flex-col justify-between rounded-lg border-2 border-dashed p-6 sm:p-7",
        dark ? "border-white/15 text-white" : "border-forest-600/25 text-charcoal",
        className,
      )}
    >
      <div>
        <p className={cn("eyebrow", dark ? "text-amber-cta" : "text-forest-600")}>Not sure what you need?</p>
        <h3 className="mt-3 text-xl font-bold tracking-tight">Tell us about the property and we&rsquo;ll point you the right way.</h3>
        <p className={cn("mt-2.5 leading-relaxed", dark ? "text-white/65" : "text-ink/70")}>
          Many projects mix tree work and ground work. Describe the job and we&rsquo;ll talk through the options.
        </p>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <a
          href={site.phone.href}
          className="inline-flex min-h-11 items-center gap-2 rounded-md bg-amber-cta px-4 font-display text-xs font-bold tracking-wider whitespace-nowrap text-charcoal uppercase hover:bg-amber-cta-hover"
        >
          <Phone className="size-4" aria-hidden="true" /> {site.phone.display}
        </a>
        <Link
          href={estimateHref()}
          className={cn(
            "font-display text-xs font-bold tracking-wider uppercase underline-offset-4 hover:underline",
            dark ? "text-white" : "text-forest-700",
          )}
        >
          Describe your project
        </Link>
      </div>
    </div>
  );
}
