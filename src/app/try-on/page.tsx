import type { Metadata } from "next";
import { ComingSoonPage, buildComingSoonMetadata } from "@/components/layout/coming-soon-page";

export const metadata: Metadata = buildComingSoonMetadata(
  "Virtual Try-On",
  "Experience Aurelia pieces on yourself — powered by advanced virtual try-on technology."
);

export default function TryOnPage() {
  return (
    <ComingSoonPage
      eyebrow="Experience"
      title="Virtual Try-On"
      description="See how our rings, necklaces, and earrings look on you — before you visit the maison. Powered by precision AR technology."
      features={[
        "Real-time ring and earring try-on",
        "Necklace draping simulation",
        "Share looks with your concierge",
        "Works on mobile and desktop",
      ]}
    />
  );
}
