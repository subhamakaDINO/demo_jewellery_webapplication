"use client";

import Image from "next/image";
import { useState } from "react";
import { ImagePlus, Search, Trash2 } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { INSTAGRAM_FEED } from "@/lib/constants";

const mediaItems = [
  ...INSTAGRAM_FEED.map((url, i) => ({
    id: `media-${i}`,
    url,
    name: `asset-${i + 1}.jpg`,
    size: `${(Math.random() * 2 + 0.5).toFixed(1)} MB`,
  })),
];

export default function AdminMediaPage() {
  const [query, setQuery] = useState("");

  const filtered = mediaItems.filter((m) =>
    m.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div>
      <PageHeader
        title="Media Library"
        description="Upload and manage images, videos, and assets."
        action={
          <Button size="sm">
            <ImagePlus className="size-4" /> Upload
          </Button>
        }
      />

      <div className="mb-6 flex max-w-md gap-3">
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search media..."
          className="border-white/10 bg-charcoal/60 text-champagne"
        />
        <Button variant="outline" size="icon">
          <Search className="size-4" />
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="group overflow-hidden rounded-sm border border-white/5 bg-charcoal/40"
          >
            <div className="relative aspect-square">
              <Image
                src={item.url}
                alt={item.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 flex items-center justify-center gap-2 bg-background/60 opacity-0 transition-opacity group-hover:opacity-100">
                <Button variant="outline" size="sm">
                  Copy URL
                </Button>
                <Button variant="ghost" size="icon">
                  <Trash2 className="size-4 text-red-400" />
                </Button>
              </div>
            </div>
            <div className="p-3">
              <p className="truncate text-xs text-champagne">{item.name}</p>
              <p className="text-[10px] text-soft-grey">{item.size}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
