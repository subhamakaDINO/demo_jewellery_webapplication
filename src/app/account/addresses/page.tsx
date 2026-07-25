"use client";

import { MapPin, Plus, Star, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { MOCK_ADDRESSES } from "@/lib/mock-dashboard-data";

export default function AccountAddressesPage() {
  const addresses = MOCK_ADDRESSES;

  return (
    <div>
      <PageHeader
        title="Addresses"
        description="Manage your delivery and billing addresses."
        action={
          <Button variant="outline" size="sm">
            <Plus className="size-4" /> Add Address
          </Button>
        }
      />

      <div className="grid gap-4 md:grid-cols-2">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className="relative rounded-sm border border-white/5 bg-charcoal/40 p-6"
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-gold" />
                <span className="text-sm font-medium text-champagne">
                  {addr.label}
                </span>
                {addr.isDefault && (
                  <span className="flex items-center gap-1 rounded-sm border border-gold/30 bg-gold/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold">
                    <Star className="size-2.5" /> Default
                  </span>
                )}
              </div>
              <button
                type="button"
                className="text-soft-grey transition-colors hover:text-red-400"
                aria-label="Delete address"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
            <address className="not-italic text-sm text-soft-grey">
              <p className="text-champagne">{addr.fullName}</p>
              <p className="mt-2">{addr.line1}</p>
              {addr.line2 && <p>{addr.line2}</p>}
              <p>
                {addr.city}, {addr.state} {addr.postalCode}
              </p>
              <p>{addr.country}</p>
              <p className="mt-2">{addr.phone}</p>
            </address>
            {!addr.isDefault && (
              <Button variant="ghost" size="sm" className="mt-4">
                Set as default
              </Button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
