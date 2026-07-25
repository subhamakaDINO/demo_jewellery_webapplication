import { Hero } from "@/features/home/hero";
import { CollectionsSection } from "@/features/home/collections-section";
import { FeaturedSection } from "@/features/home/featured-section";
import { CraftsmanshipSection } from "@/features/home/craftsmanship-section";
import { WhyChooseSection } from "@/features/home/why-choose-section";
import { VideoStorySection } from "@/features/home/video-story-section";
import { TestimonialsSection } from "@/features/home/testimonials-section";
import { InstagramSection } from "@/features/home/instagram-section";
import { AwardsSection } from "@/features/home/awards-section";
import { BonusFeaturesSection } from "@/features/home/bonus-features-section";
import { JsonLd } from "@/components/seo/json-ld";

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "JewelryStore",
          name: "AURELIA",
          description:
            "Experience handcrafted luxury jewellery designed to celebrate life's finest moments.",
          url: "https://aurelia.jewellery",
          priceRange: "$$$$",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Mumbai",
            addressCountry: "IN",
          },
        }}
      />
      <Hero />
      <CollectionsSection />
      <FeaturedSection />
      <CraftsmanshipSection />
      <WhyChooseSection />
      <VideoStorySection />
      <TestimonialsSection />
      <InstagramSection />
      <AwardsSection />
      <BonusFeaturesSection />
    </>
  );
}
