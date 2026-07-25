"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Eye, GitCompareArrows, ShoppingBag, RotateCw } from "lucide-react";
import { toast } from "sonner";
import type { Product } from "@/types";
import { formatPrice, cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useWishlistStore, useCompareStore } from "@/store/ui";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const { toggle, has } = useWishlistStore();
  const compare = useCompareStore();
  const wished = has(product.id);

  return (
    <article
      className="group product-card-shine"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
        <Link href={`/products/${product.slug}`}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width:768px) 100vw, 25vw"
          />
        </Link>
        {product.limitedEdition && (
          <span className="absolute left-3 top-3 text-[10px] tracking-[0.2em] uppercase text-gold bg-background/70 px-2 py-1 backdrop-blur">
            Limited
          </span>
        )}
        <div className="absolute right-3 top-3 flex flex-col gap-2 opacity-0 translate-y-2 transition-all duration-400 group-hover:opacity-100 group-hover:translate-y-0">
          <button
            onClick={() => {
              toggle(product.id);
              toast.success(wished ? "Removed from wishlist" : "Added to wishlist");
            }}
            className={cn(
              "flex h-9 w-9 items-center justify-center bg-background/80 backdrop-blur border border-white/10 hover:border-gold/40",
              wished && "text-gold"
            )}
            aria-label="Wishlist"
          >
            <Heart className={cn("h-3.5 w-3.5", wished && "fill-current")} />
          </button>
          <button
            onClick={() => {
              if (compare.has(product.id)) compare.remove(product.id);
              else compare.add(product);
              toast.success("Compare list updated");
            }}
            className="flex h-9 w-9 items-center justify-center bg-background/80 backdrop-blur border border-white/10 hover:border-gold/40"
            aria-label="Compare"
          >
            <GitCompareArrows className="h-3.5 w-3.5" />
          </button>
          <Link
            href={`/products/${product.slug}`}
            className="flex h-9 w-9 items-center justify-center bg-background/80 backdrop-blur border border-white/10 hover:border-gold/40"
            aria-label="Quick view"
          >
            <Eye className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/products/${product.slug}?view=360`}
            className="flex h-9 w-9 items-center justify-center bg-background/80 backdrop-blur border border-white/10 hover:border-gold/40"
            aria-label="360 view"
          >
            <RotateCw className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="absolute inset-x-0 bottom-0 translate-y-full p-3 transition-transform duration-400 group-hover:translate-y-0">
          <Button
            className="w-full"
            size="sm"
            onClick={() => {
              addItem(product);
              toast.success("Added to bag");
            }}
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add to Bag
          </Button>
        </div>
      </div>

      <div className="mt-4 space-y-1">
        <p className="text-[10px] tracking-[0.25em] uppercase text-gold/80">
          {product.collection} · {product.purity}
        </p>
        <Link
          href={`/products/${product.slug}`}
          className="font-display text-lg text-champagne hover:text-gold transition-colors block"
        >
          {product.name}
        </Link>
        <div className="flex items-baseline gap-3">
          <span className="text-sm text-champagne">{formatPrice(product.price)}</span>
          {product.compareAtPrice && (
            <span className="text-xs text-soft-grey line-through">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>
        <p className="text-xs text-soft-grey">
          {product.weight}
          {product.weightUnit}
          {product.stone ? ` · ${product.stone}` : ""}
          {product.certificate ? ` · ${product.certificate}` : ""}
        </p>
        <p className="text-[10px] tracking-wider uppercase text-soft-grey/70">
          {product.availability.replace(/_/g, " ")}
        </p>
      </div>
    </article>
  );
}
