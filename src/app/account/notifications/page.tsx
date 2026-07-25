"use client";

import { Bell, CheckCheck } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { MOCK_NOTIFICATIONS } from "@/lib/mock-dashboard-data";
import { formatDate } from "@/lib/utils";
import { useState } from "react";

export default function AccountNotificationsPage() {
  const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div>
      <PageHeader
        title="Notifications"
        description="Updates on orders, appointments, and custom requests."
        action={
          <Button variant="outline" size="sm" onClick={markAllRead}>
            <CheckCheck className="size-4" /> Mark all read
          </Button>
        }
      />

      <div className="space-y-3">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`flex gap-4 rounded-sm border p-4 transition-colors ${
              n.read
                ? "border-white/5 bg-charcoal/20"
                : "border-gold/20 bg-gold/5"
            }`}
          >
            <div
              className={`flex size-10 shrink-0 items-center justify-center rounded-sm ${
                n.read ? "bg-charcoal" : "bg-gold/20"
              }`}
            >
              <Bell
                className={`size-4 ${n.read ? "text-soft-grey" : "text-gold"}`}
              />
            </div>
            <div className="flex-1">
              <p
                className={`text-sm ${n.read ? "text-soft-grey" : "text-champagne"}`}
              >
                {n.title}
              </p>
              <p className="mt-1 text-xs text-soft-grey">{n.message}</p>
              <p className="mt-2 text-[10px] uppercase tracking-wider text-soft-grey/70">
                {formatDate(n.createdAt)}
              </p>
            </div>
            {!n.read && (
              <span className="size-2 shrink-0 rounded-full bg-gold" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
