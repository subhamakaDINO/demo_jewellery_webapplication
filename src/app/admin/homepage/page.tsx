"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function AdminHomepagePage() {
  const [sections, setSections] = useState({
    heroEnabled: true,
    collectionsEnabled: true,
    featuredEnabled: true,
    craftsmanshipEnabled: true,
    testimonialsEnabled: true,
    instagramEnabled: true,
  });

  return (
    <div>
      <PageHeader
        title="Homepage"
        description="Configure homepage sections and visibility."
      />

      <div className="max-w-xl space-y-4">
        {[
          { key: "heroEnabled" as const, label: "Hero Banner" },
          { key: "collectionsEnabled" as const, label: "Collections Grid" },
          { key: "featuredEnabled" as const, label: "Featured Products" },
          { key: "craftsmanshipEnabled" as const, label: "Craftsmanship" },
          { key: "testimonialsEnabled" as const, label: "Testimonials" },
          { key: "instagramEnabled" as const, label: "Instagram Feed" },
        ].map(({ key, label }) => (
          <label
            key={key}
            className="flex cursor-pointer items-center justify-between rounded-sm border border-white/5 bg-charcoal/40 p-4"
          >
            <span className="text-sm text-champagne">{label}</span>
            <button
              type="button"
              role="switch"
              aria-checked={sections[key]}
              onClick={() =>
                setSections((s) => ({ ...s, [key]: !s[key] }))
              }
              className={`relative h-6 w-11 rounded-full transition-colors ${
                sections[key] ? "bg-gold" : "bg-warm-grey"
              }`}
            >
              <span
                className={`absolute top-0.5 size-5 rounded-full bg-background transition-transform ${
                  sections[key] ? "left-5" : "left-0.5"
                }`}
              />
            </button>
          </label>
        ))}

        <Button className="mt-4">Save Homepage</Button>
      </div>
    </div>
  );
}
