import type { Metadata } from "next";
import { ComingSoonPage, buildComingSoonMetadata } from "@/components/layout/coming-soon-page";

export const metadata: Metadata = buildComingSoonMetadata(
  "AR Preview",
  "Explore Aurelia jewellery in augmented reality — rotate, zoom, and inspect every detail."
);

export default function ArPreviewPage() {
  return (
    <ComingSoonPage
      eyebrow="Immersive"
      title="AR Preview"
      description="Place any Aurelia piece in your space. Inspect craftsmanship from every angle with photorealistic 3D and augmented reality."
      features={[
        "Photorealistic 3D product models",
        "View in your environment via AR",
        "360° rotation and macro detail",
        "Compare pieces side by side",
      ]}
    />
  );
}
