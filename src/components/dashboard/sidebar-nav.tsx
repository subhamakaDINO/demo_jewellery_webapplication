"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SidebarNavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
}

interface SidebarNavProps {
  items: SidebarNavItem[];
  title?: string;
  subtitle?: string;
  footer?: React.ReactNode;
  variant?: "salon" | "atelier";
}

export function SidebarNav({
  items,
  title,
  subtitle = "Private Clientèle",
  footer,
  variant = "salon",
}: SidebarNavProps) {
  const pathname = usePathname();
  const isSalon = variant === "salon";

  return (
    <aside
      className={cn(
        "flex w-full flex-col lg:w-60 lg:shrink-0",
        isSalon
          ? "border-b border-white/[0.06] lg:border-b-0 lg:border-r lg:border-white/[0.06]"
          : "border-r border-white/5 bg-charcoal/50"
      )}
    >
      <div className={cn("px-6 py-8 lg:px-8", !isSalon && "border-b border-white/5")}>
        {title && (
          <p className="font-canela text-lg tracking-[0.3em] text-gold">{title}</p>
        )}
        <p
          className={cn(
            "text-[10px] uppercase tracking-[0.35em]",
            title ? "mt-2 text-soft-grey" : "text-gold/80"
          )}
        >
          {subtitle}
        </p>
      </div>

      {/* Mobile: horizontal scroll */}
      <nav className="overflow-x-auto px-4 pb-4 lg:hidden scrollbar-thin">
        <ul className="flex gap-1">
          {items.map((item) => {
            const active = isActivePath(pathname, item.href);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "inline-flex whitespace-nowrap px-3 py-2 text-[10px] tracking-[0.2em] uppercase transition-colors",
                    active ? "text-gold" : "text-soft-grey hover:text-champagne"
                  )}
                >
                  {item.label}
                  {item.badge != null && item.badge > 0 ? ` (${item.badge})` : ""}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Desktop */}
      <nav className="hidden flex-1 overflow-y-auto px-4 pb-8 lg:block lg:px-6">
        <ul className="space-y-0.5">
          {items.map((item) => {
            const active = isActivePath(pathname, item.href);
            const Icon = item.icon;

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "group flex items-center gap-3 px-3 py-3 text-[12px] tracking-wide transition-all duration-300",
                    active
                      ? "text-champagne"
                      : "text-soft-grey/80 hover:text-champagne"
                  )}
                >
                  <Icon
                    className={cn(
                      "size-3.5 shrink-0 transition-colors",
                      active ? "text-gold" : "text-soft-grey/50 group-hover:text-gold/70"
                    )}
                    strokeWidth={1.25}
                  />
                  <span className="flex-1">{item.label}</span>
                  {active && (
                    <span className="h-px w-4 bg-gold/70" aria-hidden />
                  )}
                  {item.badge != null && item.badge > 0 && (
                    <span className="font-canela text-sm text-gold">{item.badge}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {footer && (
        <div className="mt-auto hidden border-t border-white/[0.06] px-8 py-6 lg:block">
          {footer}
        </div>
      )}
    </aside>
  );
}

function isActivePath(pathname: string, href: string) {
  if (href === "/account" || href === "/admin") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
