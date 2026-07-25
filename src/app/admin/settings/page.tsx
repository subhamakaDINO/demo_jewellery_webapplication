"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BRAND } from "@/lib/constants";
import { useState } from "react";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    storeName: BRAND.name,
    email: BRAND.email,
    phone: BRAND.phone,
    currency: "INR",
    taxRate: "18",
    freeShippingThreshold: "100000",
    maintenanceMode: false,
  });

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Store configuration and global preferences."
      />

      <div className="max-w-2xl space-y-8">
        <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
          <h2 className="mb-6 font-display text-lg text-champagne">
            General
          </h2>
          <div className="space-y-4">
            {[
              { key: "storeName" as const, label: "Store Name" },
              { key: "email" as const, label: "Contact Email" },
              { key: "phone" as const, label: "Phone" },
            ].map(({ key, label }) => (
              <div key={key}>
                <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
                  {label}
                </label>
                <Input
                  value={settings[key]}
                  onChange={(e) =>
                    setSettings({ ...settings, [key]: e.target.value })
                  }
                  className="border-white/10 bg-background/50 text-champagne"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
          <h2 className="mb-6 font-display text-lg text-champagne">
            Commerce
          </h2>
          <div className="space-y-4">
            <div>
              <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
                Currency
              </label>
              <Input
                value={settings.currency}
                onChange={(e) =>
                  setSettings({ ...settings, currency: e.target.value })
                }
                className="border-white/10 bg-background/50 text-champagne"
              />
            </div>
            <div>
              <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
                Tax Rate (%)
              </label>
              <Input
                value={settings.taxRate}
                onChange={(e) =>
                  setSettings({ ...settings, taxRate: e.target.value })
                }
                className="border-white/10 bg-background/50 text-champagne"
              />
            </div>
            <div>
              <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
                Free Shipping Threshold (₹)
              </label>
              <Input
                value={settings.freeShippingThreshold}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    freeShippingThreshold: e.target.value,
                  })
                }
                className="border-white/10 bg-background/50 text-champagne"
              />
            </div>
          </div>
        </section>

        <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
          <label className="flex cursor-pointer items-center justify-between">
            <div>
              <p className="text-sm text-champagne">Maintenance Mode</p>
              <p className="text-xs text-soft-grey">
                Temporarily disable the storefront
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={settings.maintenanceMode}
              onClick={() =>
                setSettings((s) => ({
                  ...s,
                  maintenanceMode: !s.maintenanceMode,
                }))
              }
              className={`relative h-6 w-11 rounded-full transition-colors ${
                settings.maintenanceMode ? "bg-gold" : "bg-warm-grey"
              }`}
            >
              <span
                className={`absolute top-0.5 size-5 rounded-full bg-background transition-transform ${
                  settings.maintenanceMode ? "left-5" : "left-0.5"
                }`}
              />
            </button>
          </label>
        </section>

        <Button>Save Settings</Button>
      </div>
    </div>
  );
}
