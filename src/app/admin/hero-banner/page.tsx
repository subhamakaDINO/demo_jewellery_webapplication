"use client";

import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BRAND } from "@/lib/constants";
import { useState } from "react";

export default function AdminHeroBannerPage() {
  const [hero, setHero] = useState<{
    headline: string;
    subheadline: string;
    ctaText: string;
    ctaLink: string;
    imageUrl: string;
  }>({
    headline: String(BRAND.tagline),
    subheadline: String(BRAND.description),
    ctaText: "Explore Collections",
    ctaLink: "/collections",
    imageUrl:
      "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=1600&q=80",
  });

  return (
    <div>
      <PageHeader
        title="Hero Banner"
        description="Edit the homepage hero section."
      />

      <div className="max-w-xl space-y-5">
        <div>
          <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
            Headline
          </label>
          <Input
            value={hero.headline}
            onChange={(e) => setHero({ ...hero, headline: e.target.value })}
            className="border-white/10 bg-charcoal/60 text-champagne"
          />
        </div>
        <div>
          <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
            Subheadline
          </label>
          <textarea
            value={hero.subheadline}
            onChange={(e) =>
              setHero({ ...hero, subheadline: e.target.value })
            }
            rows={3}
            className="w-full rounded-sm border border-white/10 bg-charcoal/60 px-3 py-2 text-sm text-champagne focus:border-gold/40 focus:outline-none"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
              CTA Text
            </label>
            <Input
              value={hero.ctaText}
              onChange={(e) => setHero({ ...hero, ctaText: e.target.value })}
              className="border-white/10 bg-charcoal/60 text-champagne"
            />
          </div>
          <div>
            <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
              CTA Link
            </label>
            <Input
              value={hero.ctaLink}
              onChange={(e) => setHero({ ...hero, ctaLink: e.target.value })}
              className="border-white/10 bg-charcoal/60 text-champagne"
            />
          </div>
        </div>
        <div>
          <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
            Background Image URL
          </label>
          <Input
            value={hero.imageUrl}
            onChange={(e) => setHero({ ...hero, imageUrl: e.target.value })}
            className="border-white/10 bg-charcoal/60 text-champagne"
          />
        </div>
        <Button>Save Hero Banner</Button>
      </div>
    </div>
  );
}
