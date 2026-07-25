import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import { CartPageClient } from "@/features/cart/cart-page-client";
import { Reveal, TextReveal } from "@/components/experience/reveal";

export const metadata: Metadata = {
  title: "Your Bag",
  description: `Review your selections and proceed to secure checkout at ${BRAND.name}.`,
  robots: { index: false },
};

export default function CartPage() {
  return (
    <div className="min-h-screen pt-28 pb-24 md:pt-36">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        <header className="mb-12 md:mb-16">
          <Reveal>
            <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
              Shopping Bag
            </p>
          </Reveal>
          <TextReveal
            text="Your Selections"
            as="h1"
            className="font-canela text-4xl md:text-5xl text-champagne"
          />
        </header>
        <CartPageClient />
      </div>
    </div>
  );
}
