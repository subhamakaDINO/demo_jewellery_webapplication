import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { COLLECTIONS } from "@/lib/constants";

export default function AdminCollectionsPage() {
  return (
    <div>
      <PageHeader
        title="Collections"
        description="Manage jewellery collections and lookbooks."
        action={<Button size="sm">Add Collection</Button>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {COLLECTIONS.map((col) => (
          <div
            key={col.id}
            className="overflow-hidden rounded-sm border border-white/5 bg-charcoal/40"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={col.image}
                alt={col.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="p-4">
              <p className="font-display text-champagne">{col.name}</p>
              <p className="mt-1 text-xs text-soft-grey">
                {col.productCount} products
              </p>
              <Button variant="ghost" size="sm" className="mt-3" asChild>
                <Link href={`/collections/${col.slug}`}>View</Link>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
