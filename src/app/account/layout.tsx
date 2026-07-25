"use client";

import Link from "next/link";
import {
  Bell,
  Calendar,
  FileText,
  Heart,
  LayoutDashboard,
  MapPin,
  Package,
  PenTool,
  Settings,
  Truck,
  User,
} from "lucide-react";
import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { MOCK_NOTIFICATIONS } from "@/lib/mock-dashboard-data";

const accountNav = [
  { href: "/account", label: "Overview", icon: LayoutDashboard },
  { href: "/account/profile", label: "Profile", icon: User },
  { href: "/account/orders", label: "Orders", icon: Package },
  { href: "/account/wishlist", label: "Wishlist", icon: Heart },
  { href: "/account/addresses", label: "Addresses", icon: MapPin },
  { href: "/account/invoices", label: "Invoices", icon: FileText },
  { href: "/account/track", label: "Track Orders", icon: Truck },
  {
    href: "/account/notifications",
    label: "Notifications",
    icon: Bell,
    badge: MOCK_NOTIFICATIONS.filter((n) => !n.read).length,
  },
  { href: "/account/appointments", label: "Appointments", icon: Calendar },
  { href: "/account/custom-requests", label: "Custom Requests", icon: PenTool },
  { href: "/account/settings", label: "Settings", icon: Settings },
];

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_100%_0%,rgba(201,168,76,0.05),transparent)]" />

      <div className="relative mx-auto flex max-w-[1400px] flex-col pt-24 lg:flex-row lg:pt-28">
        <SidebarNav
          variant="salon"
          subtitle="Private Clientèle"
          items={accountNav}
          footer={
            <Link
              href="/"
              className="text-[10px] uppercase tracking-[0.28em] text-soft-grey transition-colors hover:text-gold"
            >
              Return to boutique →
            </Link>
          }
        />
        <div className="flex-1 px-6 pb-20 pt-6 md:px-10 lg:px-14 lg:pt-10">
          {children}
        </div>
      </div>
    </div>
  );
}
