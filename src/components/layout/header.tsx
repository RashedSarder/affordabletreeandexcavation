"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { ChevronDown, MapPin, Menu, Phone, X } from "lucide-react";
import { mainNav } from "@/content/navigation";
import { estimateCta, locationLabel, site } from "@/content/site";
import { estimateHref } from "@/content/services";
import { cn } from "@/lib/utils";
import { Logo } from "@/components/ui/logo";
import { ButtonLink } from "@/components/ui/button";
import { FacebookIcon } from "@/components/ui/brand-icons";
import { Stars } from "@/components/ui/stars";

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

function DesktopNavLinks({ pathname }: { pathname: string | null }) {
  return (
    <ul className="flex items-center">
      {mainNav.map((item) => {
        const active = isActive(pathname, item.href);
        const linkCls = cn(
          "relative flex items-center gap-1 whitespace-nowrap px-2.5 py-2 font-display text-[0.8rem] font-semibold tracking-wide text-white/85 uppercase transition-colors hover:text-white 2xl:px-3.5",
          "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-amber-cta after:transition-transform",
          active ? "text-white after:scale-x-100" : "after:scale-x-0 hover:after:scale-x-100",
        );
        if (!item.children) {
          return (
            <li key={item.href}>
              <Link href={item.href} className={linkCls} aria-current={active ? "page" : undefined}>
                {item.label}
              </Link>
            </li>
          );
        }
        return (
          <li key={item.href} className="group relative">
            <Link href={item.href} className={linkCls} aria-current={active ? "page" : undefined}>
              {item.label}
              <ChevronDown className="size-3.5 opacity-70 transition-transform group-hover:rotate-180" aria-hidden="true" />
            </Link>
            <div className="invisible absolute top-full left-0 z-10 pt-3 opacity-0 transition-[opacity,visibility] duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="w-72 overflow-hidden rounded-md border border-black/5 bg-white py-2 shadow-2xl shadow-black/25">
                {item.children.map((c) => (
                  <li key={c.href}>
                    <Link
                      href={c.href}
                      className={cn(
                        "block px-4 py-2.5 text-[0.95rem] text-ink transition-colors hover:bg-forest-50 hover:text-forest-700",
                        pathname === c.href && "bg-forest-50 font-semibold text-forest-700",
                      )}
                    >
                      {c.label}
                    </Link>
                  </li>
                ))}
                <li className="mt-1 border-t border-black/5 pt-1">
                  <Link href={item.href} className="block px-4 py-2.5 text-sm font-semibold text-forest-700 hover:bg-forest-50">
                    All {item.label.toLowerCase()} &rarr;
                  </Link>
                </li>
              </ul>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function ActiveDesktopNav() {
  return <DesktopNavLinks pathname={usePathname()} />;
}

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLElement>("a,button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded bg-amber-cta px-4 py-2 font-semibold text-charcoal focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      {/* Utility bar */}
      <div className="hidden bg-forest-950 text-[0.8rem] text-white/70 md:block">
        <div className="container-site flex h-10 items-center justify-between gap-6">
          <p className="flex items-center gap-2">
            <MapPin className="size-3.5 text-amber-cta" aria-hidden="true" />
            Tree service &amp; excavation in {locationLabel} and surrounding communities
          </p>
          <div className="flex items-center gap-5">
            <a href={site.phone.href} className="flex items-center gap-1.5 font-semibold text-white transition-colors hover:text-amber-cta">
              <Phone className="size-3.5 text-amber-cta" aria-hidden="true" />
              {site.phone.display}
            </a>
            <a
              href={site.googleMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Stars size={12} />
              <span>
                {site.rating.value.toFixed(1)} on Google &middot; {site.rating.count} reviews
              </span>
            </a>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 transition-colors hover:text-white"
            >
              <FacebookIcon className="size-3.5" />
              Facebook
            </a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <header
        className={cn(
          "sticky top-0 z-50 bg-forest-900 transition-shadow duration-300",
          scrolled && "shadow-[0_10px_30px_-12px_rgba(0,0,0,0.55)]",
        )}
      >
        <div className="container-site flex h-[4.5rem] items-center justify-between gap-4 xl:h-20">
          <Logo />

          <nav aria-label="Main" className="hidden xl:block">
            <Suspense fallback={<DesktopNavLinks pathname={null} />}>
              <ActiveDesktopNav />
            </Suspense>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <ButtonLink href={estimateHref()}>{estimateCta}</ButtonLink>
            </div>
            <a
              href={site.phone.href}
              className="flex size-11 items-center justify-center rounded-md bg-forest-700 text-white xl:hidden"
              aria-label={`Call ${site.phone.display}`}
            >
              <Phone className="size-5" aria-hidden="true" />
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="flex size-11 items-center justify-center rounded-md border border-white/20 text-white xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          ref={menuRef}
          hidden={!open}
          className="absolute inset-x-0 top-full z-40 h-[calc(100dvh-4.5rem)] overflow-y-auto overscroll-contain border-t border-white/10 bg-forest-950 xl:hidden"
        >
          <nav aria-label="Mobile" className="container-site py-6">
            <ul className="divide-y divide-white/10">
              {mainNav.map((item) => (
                <li key={item.href} className="py-1">
                  <Link
                    href={item.href}
                    onClick={close}
                    className="block py-3 font-display text-xl font-bold tracking-wide text-white uppercase"
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <ul className="mb-3 grid grid-cols-1 gap-x-4 sm:grid-cols-2">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={close} className="block py-1.5 text-[0.95rem] text-white/70 hover:text-white">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <ButtonLink href={site.phone.href} variant="outline-light" size="lg">
                <Phone className="size-4" aria-hidden="true" />
                Call {site.phone.display}
              </ButtonLink>
              <ButtonLink href={estimateHref()} size="lg" onClick={close}>
                {estimateCta}
              </ButtonLink>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
