"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { useWishlistStore } from "@/store/ui";
import { getProductsByIds } from "@/services/products";
import { ProductCard } from "@/features/products/product-card";
import { Button } from "@/components/ui/button";
import { Reveal, TextReveal } from "@/components/experience/reveal";

export function WishlistPageClient() {
  const ids = useWishlistStore((s) => s.ids);
  const products = getProductsByIds(ids);

  if (products.length === 0) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center">
        <Heart className="h-10 w-10 text-gold/40 mb-6" />
        <p className="font-canela text-2xl text-champagne mb-3">
          Your wishlist is empty
        </p>
        <p className="text-sm text-soft-grey mb-8 max-w-md">
          Save pieces you adore and return when the moment is right.
        </p>
        <Button asChild>
          <Link href="/collections">
            Discover Collections
            <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <>
      <Reveal>
        <p className="text-sm text-soft-grey mb-10">
          {products.length} {products.length === 1 ? "piece" : "pieces"} saved
        </p>
      </Reveal>
      <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>
    </>
  );
}

export function WishlistPageHeader() {
  return (
    <header className="mb-12 md:mb-16">
      <Reveal>
        <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
          Saved Pieces
        </p>
      </Reveal>
      <TextReveal
        text="Your Wishlist"
        as="h1"
        className="font-canela text-4xl md:text-5xl text-champagne"
      />
    </header>
  );
}
