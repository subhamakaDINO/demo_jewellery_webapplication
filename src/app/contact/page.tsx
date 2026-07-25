import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ContactContent } from "@/features/contact/contact-content";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${BRAND.name}. Concierge support, store locations, and private appointment booking.`,
  openGraph: {
    title: `Contact · ${BRAND.name}`,
    description: `Reach the ${BRAND.name} concierge team.`,
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Concierge"
        title="Contact Us"
        description="Whether you seek guidance on a piece, wish to commission bespoke jewellery, or simply have a question — we are here."
      />
      <ContactContent />
    </>
  );
}
