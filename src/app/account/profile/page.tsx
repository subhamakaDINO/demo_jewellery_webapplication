"use client";

import Image from "next/image";
import { useState } from "react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MOCK_CUSTOMER } from "@/lib/mock-dashboard-data";

export default function AccountProfilePage() {
  const [profile, setProfile] = useState({
    fullName: MOCK_CUSTOMER.fullName,
    email: MOCK_CUSTOMER.email,
    phone: MOCK_CUSTOMER.phone ?? "",
  });

  return (
    <div>
      <PageHeader
        title="Profile"
        description="Manage your personal information and preferences."
      />

      <div className="max-w-xl space-y-8">
        <div className="flex items-center gap-6">
          <div className="relative size-20 overflow-hidden rounded-full border border-gold/30">
            {MOCK_CUSTOMER.avatarUrl ? (
              <Image
                src={MOCK_CUSTOMER.avatarUrl}
                alt={MOCK_CUSTOMER.fullName}
                fill
                className="object-cover"
                sizes="80px"
              />
            ) : (
              <div className="flex size-full items-center justify-center bg-charcoal text-2xl text-gold">
                {MOCK_CUSTOMER.fullName.charAt(0)}
              </div>
            )}
          </div>
          <Button variant="outline" size="sm">
            Change Photo
          </Button>
        </div>

        <form
          className="space-y-5"
          onSubmit={(e) => {
            e.preventDefault();
          }}
        >
          <div>
            <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
              Full Name
            </label>
            <Input
              value={profile.fullName}
              onChange={(e) =>
                setProfile({ ...profile, fullName: e.target.value })
              }
              className="border-white/10 bg-charcoal/60 text-champagne"
            />
          </div>
          <div>
            <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
              Email
            </label>
            <Input
              type="email"
              value={profile.email}
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
              className="border-white/10 bg-charcoal/60 text-champagne"
            />
          </div>
          <div>
            <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
              Phone
            </label>
            <Input
              type="tel"
              value={profile.phone}
              onChange={(e) =>
                setProfile({ ...profile, phone: e.target.value })
              }
              className="border-white/10 bg-charcoal/60 text-champagne"
            />
          </div>
          <Button type="submit">Save Changes</Button>
        </form>
      </div>
    </div>
  );
}
