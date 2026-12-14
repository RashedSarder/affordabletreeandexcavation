import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import treeMark from "../../../public/brand/mark-tree-white.png";
import lockup from "../../../public/brand/logo-lockup-white.png";

/**
 * Header logo: the tree mark from the company logo with the company name set
 * in the same italic serif style as the original wordmark.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("group flex items-center gap-2.5 text-white", className)}
      aria-label="Affordable Tree Service & Excavation LLC, home"
    >
      <Image src={treeMark} alt="" loading="eager" className="h-11 w-auto sm:h-12" sizes="56px" />
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[1.35rem] italic sm:text-[1.55rem]">Affordable</span>
        <span className="mt-0.5 font-display text-[0.6rem] font-bold tracking-[0.16em] text-forest-200 uppercase sm:text-[0.66rem]">
          Tree Service + Excavation
        </span>
      </span>
    </Link>
  );
}

/** Full original logo lockup (white), for the footer and dark panels. */
export function LogoLockup({ className }: { className?: string }) {
  return (
    <Image
      src={lockup}
      alt="Affordable Tree Service + Excavation LLC: Trimming, Haul Off, Stump Grinding, Excavation"
      className={cn("h-auto w-full", className)}
      sizes="(min-width: 1024px) 320px, 70vw"
    />
  );
}
