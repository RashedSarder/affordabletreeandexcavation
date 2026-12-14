import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Stars({ value = 5, className, size = 16 }: { value?: number; className?: string; size?: number }) {
  return (
    <span className={cn("inline-flex items-center gap-0.5", className)} role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          aria-hidden="true"
          className={i < Math.round(value) ? "fill-amber-cta text-amber-cta" : "fill-transparent text-current opacity-40"}
        />
      ))}
    </span>
  );
}
