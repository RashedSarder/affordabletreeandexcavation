"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { MoveHorizontal } from "lucide-react";
import type { Photo } from "@/content/media";
import { cn } from "@/lib/utils";

/** Drag (or use arrow keys) to compare a before and after photo. */
export function BeforeAfter({
  before,
  after,
  title,
  className,
  sizes = "(min-width: 1024px) 60vw, 100vw",
}: {
  before: Photo;
  after: Photo;
  title: string;
  className?: string;
  sizes?: string;
}) {
  const [pos, setPos] = useState(50);
  const id = useId();

  return (
    <div
      className={cn("relative overflow-hidden rounded-lg bg-charcoal select-none", className)}
      style={{ aspectRatio: `${after.width} / ${after.height}` }}
    >
      <Image src={after.src} alt={after.alt} fill sizes={sizes} className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before.src} alt={before.alt} fill sizes={sizes} className="object-cover" />
      </div>

      <span className="eyebrow pointer-events-none absolute top-4 left-4 rounded-sm bg-black/60 px-2.5 py-1.5 text-[0.65rem] text-white">
        Before
      </span>
      <span className="eyebrow pointer-events-none absolute top-4 right-4 rounded-sm bg-amber-cta px-2.5 py-1.5 text-[0.65rem] text-charcoal">
        After
      </span>

      <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.5)]" style={{ left: `${pos}%` }}>
        <span className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-charcoal shadow-lg">
          <MoveHorizontal className="size-5" aria-hidden="true" />
        </span>
      </div>

      <label htmlFor={id} className="sr-only">
        Compare before and after: {title}
      </label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
