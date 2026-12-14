import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className={cn("eyebrow mb-4 flex items-center gap-3", align === "center" && "justify-center", dark ? "text-amber-cta" : "text-forest-600")}>
          <span aria-hidden="true" className={cn("h-0.5 w-8", dark ? "bg-amber-cta" : "bg-forest-600")} />
          {eyebrow}
        </p>
      ) : null}
      <Tag
        className={cn(
          "text-[2rem] leading-[1.08] font-extrabold tracking-tight sm:text-[2.6rem] lg:text-5xl",
          dark ? "text-white" : "text-charcoal",
        )}
      >
        {title}
      </Tag>
      {intro ? (
        <p className={cn("mt-5 text-lg leading-relaxed", dark ? "text-white/75" : "text-ink/75")}>{intro}</p>
      ) : null}
    </div>
  );
}

/** Italic serif accent echoing the "Affordable" script on the logo. */
export function Accent({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("font-serif font-semibold tracking-normal italic", className)}>{children}</span>;
}
