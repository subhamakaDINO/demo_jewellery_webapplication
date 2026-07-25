import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  icon?: LucideIcon;
  trend?: "up" | "down" | "neutral";
  className?: string;
  /** Editorial = typography only (no box). Panel = subtle bordered for admin. */
  variant?: "editorial" | "panel";
}

export function StatCard({
  title,
  value,
  change,
  icon: Icon,
  trend = "neutral",
  className,
  variant = "editorial",
}: StatCardProps) {
  if (variant === "editorial") {
    return (
      <div className={cn("py-2", className)}>
        <p className="text-[10px] uppercase tracking-[0.28em] text-soft-grey/80">
          {title}
        </p>
        <p className="mt-3 font-canela text-3xl tracking-wide text-champagne md:text-4xl">
          {value}
        </p>
        {change && (
          <p
            className={cn(
              "mt-2 text-xs",
              trend === "up" && "text-gold",
              trend === "down" && "text-soft-grey",
              trend === "neutral" && "text-soft-grey/70"
            )}
          >
            {change}
          </p>
        )}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "group relative overflow-hidden border border-white/[0.06] bg-charcoal/40 p-6 transition-colors duration-500 hover:border-gold/20",
        className
      )}
    >
      <div className="relative flex items-start justify-between">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-soft-grey">
            {title}
          </p>
          <p className="mt-2 font-canela text-2xl text-champagne">{value}</p>
          {change && (
            <p className="mt-2 text-xs text-soft-grey">{change}</p>
          )}
        </div>
        {Icon && (
          <Icon className="size-4 text-gold/60" strokeWidth={1.25} />
        )}
      </div>
    </div>
  );
}
