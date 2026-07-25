"use client";

import Image from "next/image";
import Link from "next/link";
import { X, GitCompareArrows, ArrowRight, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useCompareStore } from "@/store/ui";
import { useCartStore } from "@/store/cart";
import { formatPrice, cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Reveal, TextReveal } from "@/components/experience/reveal";
import type { Product } from "@/types";

function formatMetal(metal: string): string {
  return metal.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatAvailability(avail: string): string {
  return avail.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

const COMPARE_ROWS: {
  label: string;
  getValue: (p: Product) => string | number | undefined;
}[] = [
  { label: "Price", getValue: (p) => formatPrice(p.price, p.currency) },
  { label: "Metal", getValue: (p) => formatMetal(p.metal) },
  { label: "Purity", getValue: (p) => p.purity },
  {
    label: "Weight",
    getValue: (p) => `${p.weight}${p.weightUnit}`,
  },
  { label: "Stone", getValue: (p) => p.stone ?? "—" },
  {
    label: "Carat",
    getValue: (p) => (p.stoneCarat ? `${p.stoneCarat} ct` : "—"),
  },
  { label: "Certificate", getValue: (p) => p.certificate ?? "—" },
  {
    label: "Availability",
    getValue: (p) => formatAvailability(p.availability),
  },
  { label: "Rating", getValue: (p) => (p.rating ? `${p.rating}/5` : "—") },
  { label: "Category", getValue: (p) => p.category },
  { label: "Collection", getValue: (p) => p.collection },
];

export function ComparePageClient() {
  const { products, remove, clear } = useCompareStore();
  const addItem = useCartStore((s) => s.addItem);

  if (products.length === 0) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
        <GitCompareArrows className="h-10 w-10 text-gold/40 mb-6" />
        <p className="font-canela text-2xl text-champagne mb-3">
          Nothing to compare
        </p>
        <p className="text-sm text-soft-grey mb-8 max-w-md">
          Add up to three pieces to compare specifications side by side.
        </p>
        <Button asChild>
          <Link href="/shop">
            Browse All Pieces
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div>
      <Reveal className="mb-8 flex items-center justify-between">
        <p className="text-sm text-soft-grey">
          Comparing {products.length} of 3 pieces
        </p>
        <button
          onClick={clear}
          className="text-xs tracking-[0.2em] uppercase text-soft-grey hover:text-gold transition-colors"
        >
          Clear All
        </button>
      </Reveal>

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr>
              <th className="sticky left-0 z-10 bg-background p-4 text-left w-40" />
              {products.map((product) => (
                <th
                  key={product.id}
                  className="p-4 text-left align-top min-w-[220px] border-l border-white/5"
                >
                  <div className="relative aspect-square mb-4 overflow-hidden bg-charcoal">
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="220px"
                    />
                    <button
                      onClick={() => remove(product.id)}
                      className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center bg-background/80 text-soft-grey hover:text-gold"
                      aria-label="Remove from compare"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <Link
                    href={`/products/${product.slug}`}
                    className="font-display text-base text-champagne hover:text-gold transition-colors line-clamp-2"
                  >
                    {product.name}
                  </Link>
                  <p className="mt-2 text-sm text-gold">
                    {formatPrice(product.price, product.currency)}
                  </p>
                  <Button
                    size="sm"
                    className="mt-4 w-full"
                    onClick={() => {
                      addItem(product);
                      toast.success("Added to bag");
                    }}
                    disabled={product.availability === "sold_out"}
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Add to Bag
                  </Button>
                </th>
              ))}
              {products.length < 3 && (
                <th className="p-4 text-left align-top min-w-[220px] border-l border-white/5 border-dashed">
                  <Link
                    href="/shop"
                    className="flex aspect-square items-center justify-center border border-dashed border-white/10 text-soft-grey hover:border-gold/40 hover:text-gold transition-colors"
                  >
                    <span className="text-xs tracking-[0.2em] uppercase">
                      + Add Piece
                    </span>
                  </Link>
                </th>
              )}
            </tr>
          </thead>
          <tbody>
            {COMPARE_ROWS.map((row, i) => (
              <tr
                key={row.label}
                className={cn(
                  "border-t border-white/5",
                  i % 2 === 0 && "bg-charcoal/20"
                )}
              >
                <td className="sticky left-0 z-10 bg-background p-4 text-[10px] tracking-[0.25em] uppercase text-gold">
                  {row.label}
                </td>
                {products.map((product) => (
                  <td
                    key={product.id}
                    className="p-4 text-sm text-champagne border-l border-white/5"
                  >
                    {row.getValue(product)}
                  </td>
                ))}
                {products.length < 3 && <td className="border-l border-white/5" />}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ComparePageHeader() {
  return (
    <header className="mb-12 md:mb-16">
      <Reveal>
        <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
          Side by Side
        </p>
      </Reveal>
      <TextReveal
        text="Compare Pieces"
        as="h1"
        className="font-canela text-4xl md:text-5xl text-champagne"
      />
    </header>
  );
}
