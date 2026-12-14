import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "dark" | "outline-light" | "outline-dark" | "light";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-display font-bold uppercase tracking-wide transition-[background-color,color,border-color,transform,box-shadow] duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-amber-cta text-charcoal shadow-[0_8px_24px_-10px_rgba(240,180,41,0.7)] hover:bg-amber-cta-hover",
  dark: "bg-forest-700 text-white hover:bg-forest-600",
  light: "bg-white text-forest-800 hover:bg-forest-50",
  "outline-light": "border-2 border-white/40 text-white hover:border-white hover:bg-white/10",
  "outline-dark": "border-2 border-forest-700/30 text-forest-800 hover:border-forest-700 hover:bg-forest-700/5",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-[0.8125rem]",
  lg: "min-h-13 px-7 text-sm",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

interface ButtonLinkProps extends Omit<ComponentProps<"a">, "href"> {
  href: string;
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

/**
 * A link styled as a button. Internal paths use next/link; phone, SMS and
 * external URLs use a plain anchor (external ones open in a new tab).
 */
export function ButtonLink({ href, variant = "primary", size = "md", className, children, ...rest }: ButtonLinkProps) {
  const cls = buttonClass(variant, size, className);
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={cls}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}
