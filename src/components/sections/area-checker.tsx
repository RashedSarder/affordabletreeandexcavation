"use client";

import Link from "next/link";
import { useId, useState, type FormEvent } from "react";
import { CircleCheck, MapPin, Phone, Search } from "lucide-react";
import { serviceAreas } from "@/content/areas";
import { site } from "@/content/site";
import { estimateHref } from "@/content/services";

type Result = { kind: "yes"; area: string } | { kind: "ask"; query: string } | null;

function normalise(v: string) {
  return v
    .toLowerCase()
    .replace(/,?\s*(tn|tennessee|ky|kentucky)\b/g, "")
    .replace(/[^a-z0-9 ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function AreaChecker() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Result>(null);
  const id = useId();

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const q = normalise(value);
    if (!q) return;
    const zip = q.match(/\b\d{5}\b/)?.[0];
    const hit = serviceAreas.find((a) => (zip ? a.zips.includes(zip) : normalise(a.name) === q));
    setResult(hit ? { kind: "yes", area: `${hit.name}, ${hit.state}` } : { kind: "ask", query: value.trim() });
  };

  return (
    <div className="rounded-lg bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8">
      <form onSubmit={onSubmit}>
        <label htmlFor={id} className="font-display text-lg font-bold text-charcoal">
          Do you serve my property?
        </label>
        <p className="mt-1 text-[0.95rem] text-ink/65">Enter your town or ZIP code.</p>
        <div className="mt-4 flex gap-2">
          <div className="relative flex-1">
            <MapPin className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink/40" aria-hidden="true" />
            <input
              id={id}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="e.g. White House or 37188"
              autoComplete="postal-code"
              className="h-12 w-full rounded-md border border-black/15 bg-bone/50 pr-3 pl-10 text-base text-charcoal outline-none placeholder:text-ink/40 focus:border-forest-600 focus:ring-2 focus:ring-forest-600/20"
            />
          </div>
          <button
            type="submit"
            className="flex h-12 items-center gap-2 rounded-md bg-forest-700 px-5 font-display text-sm font-bold tracking-wide text-white uppercase transition-colors hover:bg-forest-600"
          >
            <Search className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">Check</span>
            <span className="sr-only sm:hidden">Check area</span>
          </button>
        </div>
      </form>

      <div aria-live="polite" className="empty:hidden">
        {result?.kind === "yes" ? (
          <div className="mt-5 flex gap-3 rounded-md bg-forest-50 p-4 text-forest-800">
            <CircleCheck className="mt-0.5 size-5 shrink-0 text-forest-600" aria-hidden="true" />
            <div>
              <p className="font-semibold">Yes, {result.area} is in our service area.</p>
              <Link href={estimateHref()} className="mt-1 inline-block font-semibold text-forest-700 underline underline-offset-2">
                Request an estimate
              </Link>
            </div>
          </div>
        ) : null}
        {result?.kind === "ask" ? (
          <div className="mt-5 rounded-md bg-earth-50 p-4 text-earth-800">
            <p className="font-semibold">Let&rsquo;s confirm &ldquo;{result.query}&rdquo; with a quick call.</p>
            <p className="mt-1 text-[0.95rem] text-earth-800/80">
              We&rsquo;re based in White House, TN and work in surrounding communities. Call or send your address with an
              estimate request and we&rsquo;ll let you know whether we can take on your project.
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem] font-semibold">
              <a href={site.phone.href} className="inline-flex items-center gap-1.5 text-forest-700 underline underline-offset-2">
                <Phone className="size-4" aria-hidden="true" /> {site.phone.display}
              </a>
              <Link href={estimateHref()} className="text-forest-700 underline underline-offset-2">
                Send your address
              </Link>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
