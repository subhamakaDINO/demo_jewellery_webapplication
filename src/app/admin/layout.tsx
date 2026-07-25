"use client";

import Link from "next/link";
import {
  BarChart3,
  Calendar,
  Gift,
  Home,
  Image,
  LayoutDashboard,
  Layers,
  Package,
  Settings,
  ShoppingBag,
  Star,
  Tag,
  TrendingUp,
  Users,
  Warehouse,
  FileText,
  Sparkles,
} from "lucide-react";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";

const adminNav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/sales", label: "Sales", icon: TrendingUp },
  { href: "/admin/orders", label: "Orders", icon: Package },
  { href: "/admin/inventory", label: "Inventory", icon: Warehouse },
  { href: "/admin/products", label: "Products", icon: ShoppingBag },
  { href: "/admin/collections", label: "Collections", icon: Layers },
  { href: "/admin/categories", label: "Categories", icon: Tag },
  { href: "/admin/customers", label: "Customers", icon: Users },
  { href: "/admin/appointments", label: "Appointments", icon: Calendar },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
  { href: "/admin/coupons", label: "Coupons", icon: Gift },
  { href: "/admin/cms", label: "CMS", icon: FileText },
  { href: "/admin/homepage", label: "Homepage", icon: Home },
  { href: "/admin/hero-banner", label: "Hero Banner", icon: Sparkles },
  { href: "/admin/media", label: "Media Library", icon: Image },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-[calc(100vh-5rem)] bg-background">
      <div className="mx-auto flex max-w-[1600px] flex-col lg:flex-row">
        <SidebarNav
          variant="atelier"
          title="AURELIA"
          items={adminNav}
          subtitle="Atelier Console"
          footer={
            <div className="space-y-3">
              <p className="text-[10px] uppercase tracking-[0.28em] text-soft-grey">
                Signed in as Admin
              </p>
              <Link
                href="/"
                className="block text-[10px] uppercase tracking-[0.28em] text-soft-grey transition-colors hover:text-gold"
              >
                View storefront →
              </Link>
            </div>
          }
        />
        <div className="flex-1 px-6 py-8 pt-24 lg:px-10 lg:py-10 lg:pt-28">{children}</div>
      </div>
    </div>
  );
}
