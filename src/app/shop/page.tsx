import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import { ShopBrowse } from "@/features/shop/shop-browse";
import { Reveal, TextReveal } from "@/components/experience/reveal";

export const metadata: Metadata = {
  title: "Shop All",
  description: `Browse the complete ${BRAND.name} catalogue — diamonds, gold, engagement rings, and haute joaillerie.`,
};

export default function ShopPage() {
  return (
    <div className="min-h-screen pt-28 pb-24 md:pt-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <header className="mb-12 md:mb-16 max-w-3xl">
          <Reveal>
            <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
              The Catalogue
            </p>
          </Reveal>
          <TextReveal
            text="All Pieces"
            as="h1"
            className="font-canela text-4xl md:text-6xl text-champagne"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 text-base text-soft-grey leading-relaxed">
              Every creation from the atelier — searchable, filterable, and
              ready to become yours.
            </p>
          </Reveal>
        </header>
        <ShopBrowse />
      </div>
    </div>
  );
}
