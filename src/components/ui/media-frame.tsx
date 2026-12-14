import Image from "next/image";
import type { Photo } from "@/content/media";
import type { ServiceCategory } from "@/content/services";
import { cn } from "@/lib/utils";
import { Topo } from "./topo";
import treeMark from "../../../public/brand/mark-tree-white.png";
import excavatorMark from "../../../public/brand/mark-excavator-white.png";

const tones: Record<ServiceCategory, { bg: string; topo: string; mark: typeof treeMark }> = {
  tree: { bg: "bg-forest-700", topo: "text-forest-400/25", mark: treeMark },
  excavation: { bg: "bg-earth-700", topo: "text-earth-300/25", mark: excavatorMark },
};

/**
 * Shows a real photo when one has been added in content/media.ts, otherwise a
 * branded panel built from the company's logo artwork. Never a stock photo.
 */
export function MediaFrame({
  photo,
  tone,
  label,
  priority,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  className,
  markClassName,
  topoPreset,
}: {
  photo?: Photo | null;
  tone: ServiceCategory;
  label?: string;
  priority?: boolean;
  sizes?: string;
  className?: string;
  markClassName?: string;
  topoPreset?: "a" | "b" | "c";
}) {
  if (photo) {
    return (
      <div className={cn("relative overflow-hidden bg-charcoal", className)}>
        <Image src={photo.src} alt={photo.alt} fill preload={priority} sizes={sizes} className="object-cover" />
      </div>
    );
  }

  const t = tones[tone];
  return (
    <div className={cn("relative isolate overflow-hidden", t.bg, className)}>
      <Topo preset={topoPreset ?? (tone === "tree" ? "a" : "b")} className={t.topo} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(255,255,255,0.10),transparent_60%)]" />
      <div className="relative flex h-full w-full items-center justify-center p-8">
        <Image
          src={t.mark}
          alt=""
          sizes="240px"
          className={cn("h-auto w-[42%] max-w-56 opacity-95 drop-shadow-[0_10px_30px_rgba(0,0,0,0.35)]", markClassName)}
        />
      </div>
      {label ? (
        <span className="eyebrow absolute bottom-4 left-4 rounded-sm bg-black/30 px-2.5 py-1.5 text-[0.65rem] text-white/90">
          {label}
        </span>
      ) : null}
    </div>
  );
}
