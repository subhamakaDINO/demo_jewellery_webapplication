import type { Metadata } from "next";
import { ComingSoonPage, buildComingSoonMetadata } from "@/components/layout/coming-soon-page";

export const metadata: Metadata = buildComingSoonMetadata(
  "AI Recommendations",
  "Discover jewellery curated by our AI stylist — personalised to your taste, occasion, and budget."
);

export default function AiRecommendPage() {
  return (
    <ComingSoonPage
      eyebrow="Intelligence"
      title="AI Stylist"
      description="Tell us your story. Our AI concierge will curate pieces from our collections — matched to your style, occasion, and preferences."
      features={[
        "Personalised collection recommendations",
        "Occasion-based styling guidance",
        "Budget-aware curation",
        "Save and share your wishlist",
      ]}
    />
  );
}
