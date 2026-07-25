import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { COLLECTIONS } from "@/lib/constants";
import {
  getCollectionBySlug,
  getProductsByCollection,
} from "@/services/products";
import { CollectionProducts } from "@/features/collections/collection-products";
import { Reveal, TextReveal } from "@/components/experience/reveal";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) return { title: "Collection Not Found" };

  return {
    title: collection.name,
    description: collection.description,
    openGraph: {
      title: `${collection.name} · AURELIA`,
      description: collection.description,
      images: [{ url: collection.image, alt: collection.name }],
    },
  };
}

export default async function CollectionPage({ params }: PageProps) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);

  if (!collection) notFound();

  const products = getProductsByCollection(slug);

  return (
    <div className="relative min-h-screen">
      <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
        <Image
          src={collection.image}
          alt={collection.name}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/20" />
        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-[1600px] px-5 pb-12 md:px-10 md:pb-16">
            <Reveal>
              <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-3">
                Collection
              </p>
            </Reveal>
            <TextReveal
              text={collection.name}
              as="h1"
              className="font-canela text-5xl md:text-7xl text-champagne"
            />
            <Reveal delay={0.2}>
              <p className="mt-4 max-w-xl text-base text-soft-grey leading-relaxed">
                {collection.description}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <CollectionProducts
            products={products}
            collectionName={collection.name}
          />
        </div>
      </section>
    </div>
  );
}
