"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { projectCategories, type Project, type ProjectCategory } from "@/content/projects";
import { site } from "@/content/site";
import { BeforeAfter } from "./before-after";
import { cn } from "@/lib/utils";

const labelFor = (id: ProjectCategory) => projectCategories.find((c) => c.id === id)?.label ?? id;

export function ProjectGallery({ projects, limit }: { projects: Project[]; limit?: number }) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const visible = useMemo(() => {
    const list = filter === "all" ? projects : projects.filter((p) => p.category === filter);
    return limit ? list.slice(0, limit) : list;
  }, [projects, filter, limit]);

  const counts = useMemo(() => {
    const c: Record<string, number> = {};
    for (const p of projects) c[p.category] = (c[p.category] ?? 0) + 1;
    return c;
  }, [projects]);

  const open = (i: number) => {
    setOpenIndex(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (dir: 1 | -1) => setOpenIndex((i) => (i === null ? i : (i + dir + visible.length) % visible.length)),
    [visible.length],
  );

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setOpenIndex(null);
    d.addEventListener("keydown", onKey);
    d.addEventListener("close", onClose);
    return () => {
      d.removeEventListener("keydown", onKey);
      d.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = openIndex !== null ? visible[openIndex] : null;

  const filterBtn = (id: ProjectCategory | "all", label: string, count: number) => (
    <button
      key={id}
      type="button"
      aria-pressed={filter === id}
      onClick={() => setFilter(id)}
      className={cn(
        "rounded-full border px-4 py-2 font-display text-xs font-bold tracking-wider uppercase transition-colors",
        filter === id
          ? "border-forest-700 bg-forest-700 text-white"
          : "border-black/10 bg-white text-ink/75 hover:border-forest-600 hover:text-forest-700",
      )}
    >
      {label} <span className={filter === id ? "text-white/60" : "text-ink/40"}>({count})</span>
    </button>
  );

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {filterBtn("all", "All Projects", projects.length)}
        {projectCategories.map((c) => filterBtn(c.id, c.label, counts[c.id] ?? 0))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 rounded-lg border border-dashed border-black/15 bg-white p-10 text-center text-ink/70">
          No photos in this category yet. See our latest work on{" "}
          <a href={site.facebook} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest-700 underline">
            Facebook
          </a>
          .
        </p>
      ) : (
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {visible.map((p, i) => (
            <li key={p.id} className={cn(i === 0 && visible.length > 3 && "sm:col-span-2 sm:row-span-2")}>
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block aspect-[4/3] h-full w-full overflow-hidden rounded-lg bg-charcoal text-left"
              >
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  sizes={i === 0 && visible.length > 3 ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"}
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                {p.before ? (
                  <span className="eyebrow absolute top-3 left-3 rounded-sm bg-amber-cta px-2 py-1 text-[0.6rem] text-charcoal">
                    Before &amp; After
                  </span>
                ) : null}
                <span className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-white/90 text-charcoal opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  <Expand className="size-4" aria-hidden="true" />
                </span>
                <span className="absolute inset-x-0 bottom-0 p-5">
                  <span className="eyebrow block text-[0.65rem] text-amber-cta">{labelFor(p.category)}</span>
                  <span className="mt-1 block font-display text-lg leading-snug font-bold text-white">{p.title}</span>
                  {p.location ? <span className="mt-0.5 block text-sm text-white/70">{p.location}</span> : null}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        aria-label={current ? current.title : "Project photo"}
        className="lightbox m-auto h-full max-h-none w-full max-w-none bg-transparent p-0 text-white backdrop:bg-black/90"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        {current ? (
          <div className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-10" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="w-full max-w-5xl">
              {current.before ? (
                <BeforeAfter before={current.before} after={current.image} title={current.title} sizes="90vw" className="max-h-[72vh]" />
              ) : (
                <div className="relative max-h-[72vh]" style={{ aspectRatio: `${current.image.width} / ${current.image.height}` }}>
                  <Image src={current.image.src} alt={current.image.alt} fill sizes="90vw" className="rounded-lg object-contain" />
                </div>
              )}
              <div className="mt-4 flex items-start justify-between gap-6">
                <div>
                  <p className="eyebrow text-amber-cta">{labelFor(current.category)}</p>
                  <h3 className="mt-1 text-xl font-bold">{current.title}</h3>
                  {current.description ? <p className="mt-1 max-w-2xl text-white/70">{current.description}</p> : null}
                </div>
                <p className="shrink-0 text-sm text-white/50">
                  {(openIndex ?? 0) + 1} / {visible.length}
                </p>
              </div>
            </div>
          </div>
        ) : null}
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="fixed top-4 right-4 flex size-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
        >
          <X className="size-6" aria-hidden="true" />
        </button>
        {visible.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous project"
              className="fixed top-1/2 left-3 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronLeft className="size-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next project"
              className="fixed top-1/2 right-3 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronRight className="size-6" aria-hidden="true" />
            </button>
          </>
        ) : null}
      </dialog>
    </div>
  );
}
