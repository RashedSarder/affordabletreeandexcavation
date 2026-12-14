import { MapPin, Phone, Star, Tractor } from "lucide-react";
import { locationLabel, site } from "@/content/site";
import { cn } from "@/lib/utils";

const items = [
  {
    icon: Star,
    title: `${site.rating.value.toFixed(1)} stars on Google`,
    text: `From ${site.rating.count} customer reviews`,
    href: site.googleMaps,
  },
  {
    icon: Tractor,
    title: "Trees + excavation",
    text: "One company, one call",
    href: "/#services",
  },
  {
    icon: MapPin,
    title: `Based in ${locationLabel}`,
    text: "And surrounding communities",
    href: "/service-area",
  },
  {
    icon: Phone,
    title: site.phone.display,
    text: "Call to talk through your project",
    href: site.phone.href,
  },
];

export function TrustBar() {
  return (
    <section aria-label="Why customers call us" className="border-b border-black/5 bg-white">
      <ul className="container-site grid grid-cols-2 lg:grid-cols-4">
        {items.map((item, i) => {
          const external = item.href.startsWith("http");
          return (
            <li
              key={item.title}
              className={cn("border-black/5", i % 2 === 1 && "border-l", i > 1 && "border-t lg:border-t-0", i > 0 && "lg:border-l")}
            >
              <a
                href={item.href}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group flex h-full items-center gap-3 px-1 py-5 sm:gap-4 sm:px-4 lg:px-6 lg:py-7"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-forest-50 text-forest-600 transition-colors group-hover:bg-forest-600 group-hover:text-white sm:size-12">
                  <item.icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-display text-[0.92rem] font-bold text-charcoal sm:text-base">{item.title}</span>
                  <span className="block text-sm text-ink/60">{item.text}</span>
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
