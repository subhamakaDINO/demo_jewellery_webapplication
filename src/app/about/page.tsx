import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { AboutContent } from "@/features/about/about-content";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About",
  description: `Discover the story of ${BRAND.name} — four decades of haute joaillerie, master craftsmanship, and timeless design.`,
  openGraph: {
    title: `About · ${BRAND.name}`,
    description: `The maison story, craftsmanship philosophy, and heritage of ${BRAND.name}.`,
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="The Maison"
        title="Our Story"
        description="Four decades of devotion to the art of fine jewellery — where Indian heritage meets European refinement."
      />
      <AboutContent />
    </>
  );
}
