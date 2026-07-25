import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS, BRAND } from "@/lib/constants";
import { Reveal, TextReveal } from "@/components/experience/reveal";

export const metadata: Metadata = {
  title: "Collections",
  description: `Explore ${BRAND.name}'s curated luxury jewellery collections — diamonds, gold, engagement, wedding, and haute joaillerie.`,
};

export default function CollectionsPage() {
  return (
    <div className="relative min-h-screen pt-28 pb-24 md:pt-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <header className="mb-16 md:mb-24 max-w-3xl">
          <Reveal>
            <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
              The Atelier
            </p>
          </Reveal>
          <TextReveal
            text="All Collections"
            as="h1"
            className="font-canela text-5xl md:text-7xl text-champagne"
          />
          <Reveal delay={0.15}>
            <p className="mt-6 text-base md:text-lg text-soft-grey leading-relaxed">
              Eight distinct worlds of craftsmanship — each a dialogue between
              heritage technique and contemporary form. Discover the collection
              that speaks to your moment.
            </p>
          </Reveal>
        </header>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {COLLECTIONS.map((collection, i) => (
            <Reveal key={collection.id} delay={i * 0.06}>
              <Link
                href={`/collections/${collection.slug}`}
                className="group relative block aspect-[3/4] overflow-hidden"
              >
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  sizes="(max-width:768px) 100vw, 25vw"
                  priority={i < 4}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-gold mb-2">
                    {collection.productCount} Pieces
                  </p>
                  <h2 className="font-display text-2xl md:text-3xl text-champagne group-hover:text-gold transition-colors duration-500">
                    {collection.name}
                  </h2>
                  <p className="mt-3 text-sm text-soft-grey leading-relaxed opacity-0 translate-y-3 transition-all duration-500 group-hover:opacity-100 group-hover:translate-y-0">
                    {collection.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-[11px] tracking-[0.2em] uppercase text-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    Explore <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.3} className="mt-24 border-t border-white/5 pt-16 text-center">
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
            Bespoke
          </p>
          <h2 className="font-canela text-3xl md:text-4xl text-champagne mb-4">
            Cannot find your vision?
          </h2>
          <p className="text-soft-grey max-w-lg mx-auto mb-8">
            Our master artisans accept private commissions. From sketch to
            certification, every detail is yours to define.
          </p>
          <Link
            href="/custom"
            className="inline-flex items-center gap-2 text-xs tracking-[0.25em] uppercase text-gold hover:text-gold-accent transition-colors"
          >
            Commission a Piece <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </Reveal>
      </div>
    </div>
  );
}
