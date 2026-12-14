import Link from "next/link";
import { ClipboardList, Phone } from "lucide-react";
import { site } from "@/content/site";
import { estimateHref } from "@/content/services";

/** Floating call / estimate bar, phones and small tablets only. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-forest-950/95 px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.5)] md:hidden">
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={site.phone.href}
          className="flex min-h-12 items-center justify-center gap-2 rounded-md bg-amber-cta font-display text-sm font-bold tracking-wide text-charcoal uppercase"
        >
          <Phone className="size-4" aria-hidden="true" />
          Call Now
        </a>
        <Link
          href={estimateHref()}
          className="flex min-h-12 items-center justify-center gap-2 rounded-md border-2 border-white/30 font-display text-sm font-bold tracking-wide text-white uppercase"
        >
          <ClipboardList className="size-4" aria-hidden="true" />
          Estimate
        </Link>
      </div>
    </div>
  );
}
