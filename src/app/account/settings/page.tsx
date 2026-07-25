"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function AccountSettingsPage() {
  const [settings, setSettings] = useState({
    emailOrders: true,
    emailPromotions: false,
    smsUpdates: true,
    newsletter: true,
  });

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage notifications, privacy, and account preferences."
      />

      <div className="max-w-xl space-y-8">
        <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
          <h2 className="mb-4 font-display text-lg text-champagne">
            Notifications
          </h2>
          <div className="space-y-4">
            {[
              { key: "emailOrders" as const, label: "Order updates via email" },
              {
                key: "emailPromotions" as const,
                label: "Exclusive offers & events",
              },
              { key: "smsUpdates" as const, label: "SMS delivery alerts" },
              { key: "newsletter" as const, label: "Aurelia journal newsletter" },
            ].map(({ key, label }) => (
              <label
                key={key}
                className="flex cursor-pointer items-center justify-between gap-4"
              >
                <span className="text-sm text-soft-grey">{label}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={settings[key]}
                  onClick={() =>
                    setSettings((s) => ({ ...s, [key]: !s[key] }))
                  }
                  className={`relative h-6 w-11 rounded-full transition-colors ${
                    settings[key] ? "bg-gold" : "bg-warm-grey"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 size-5 rounded-full bg-background transition-transform ${
                      settings[key] ? "left-5" : "left-0.5"
                    }`}
                  />
                </button>
              </label>
            ))}
          </div>
        </section>

        <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
          <h2 className="mb-4 font-display text-lg text-champagne">
            Change Password
          </h2>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
            }}
          >
            <Input
              type="password"
              placeholder="Current password"
              className="border-white/10 bg-background/50 text-champagne"
            />
            <Input
              type="password"
              placeholder="New password"
              className="border-white/10 bg-background/50 text-champagne"
            />
            <Input
              type="password"
              placeholder="Confirm new password"
              className="border-white/10 bg-background/50 text-champagne"
            />
            <Button type="submit" variant="outline">
              Update Password
            </Button>
          </form>
        </section>

        <section className="rounded-sm border border-red-500/20 bg-red-500/5 p-6">
          <h2 className="mb-2 font-display text-lg text-red-300">Danger Zone</h2>
          <p className="mb-4 text-sm text-soft-grey">
            Permanently delete your account and all associated data.
          </p>
          <Button variant="outline" className="border-red-500/30 text-red-300">
            Delete Account
          </Button>
        </section>
      </div>
    </div>
  );
}
