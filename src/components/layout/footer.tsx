import Link from "next/link";
import { MapPin, Phone } from "lucide-react";
import { estimateCta, locationLabel, site } from "@/content/site";
import { estimateHref, excavationServices, serviceHref, treeServices } from "@/content/services";
import { LogoLockup } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { FacebookIcon, GoogleIcon } from "@/components/ui/brand-icons";
import { Topo } from "@/components/ui/topo";
import { CurrentYear } from "./current-year";

const company = [
  { label: "Home", href: "/" },
  { label: "Our Projects", href: "/projects" },
  { label: "About Us", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Service Area", href: "/service-area" },
  { label: "Contact", href: "/contact" },
];

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="eyebrow mb-5 text-amber-cta">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="text-white/70 transition-colors hover:text-white">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-forest-950 pb-24 text-[0.95rem] text-white md:pb-0">
      <Topo preset="c" className="-z-10 text-white/[0.04]" />
      <div className="container-site grid gap-12 py-16 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <LogoLockup className="max-w-[300px]" />
          <p className="mt-6 max-w-sm leading-relaxed text-white/70">
            Tree service and excavation from one {locationLabel} company: tree removal, trimming, stump grinding, land
            clearing, grading, drainage and pond construction.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink href={estimateHref()}>{estimateCta}</ButtonLink>
          </div>
        </div>

        <div className="grid gap-10 sm:grid-cols-3 lg:col-span-5">
          <Column title="Tree Services" links={treeServices.map((s) => ({ label: s.title, href: serviceHref(s) }))} />
          <Column title="Excavation" links={excavationServices.map((s) => ({ label: s.title, href: serviceHref(s) }))} />
          <Column title="Company" links={company} />
        </div>

        <div className="lg:col-span-3">
          <h2 className="eyebrow mb-5 text-amber-cta">Get in touch</h2>
          <ul className="space-y-4">
            <li>
              <a href={site.phone.href} className="group flex items-start gap-3">
                <Phone className="mt-1 size-4 text-amber-cta" aria-hidden="true" />
                <span>
                  <span className="block font-display text-xl font-bold group-hover:text-amber-cta">{site.phone.display}</span>
                  <span className="text-sm text-white/60">Call for an estimate</span>
                </span>
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-1 size-4 text-amber-cta" aria-hidden="true" />
              <span className="text-white/70">
                {site.address.locality}, {site.address.regionName} {site.address.postalCode}
                <br />
                <span className="text-sm text-white/50">P.O. Box {site.address.poBox}</span>
              </span>
            </li>
            <li>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/70 transition-colors hover:text-white"
              >
                <FacebookIcon className="size-4 text-white" />
                Follow our work on Facebook
              </a>
            </li>
            <li>
              <a
                href={site.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-white/70 transition-colors hover:text-white"
              >
                <GoogleIcon className="size-4" />
                Find us on Google Maps
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-sm text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <p>Tree Service &amp; Excavation &middot; {locationLabel}</p>
        </div>
      </div>
    </footer>
  );
}
