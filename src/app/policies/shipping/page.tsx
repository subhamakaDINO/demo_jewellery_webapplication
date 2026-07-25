import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/experience/reveal";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Shipping Policy",
  description: `Shipping and delivery information for ${BRAND.name} — insured worldwide delivery and white-glove service.`,
};

const SECTIONS = [
  {
    title: "Domestic Shipping",
    content:
      "All orders within India are shipped via insured courier partners with full tracking. Standard delivery takes 3–5 business days. Express delivery (1–2 business days) is available for select in-stock pieces at checkout.",
  },
  {
    title: "International Shipping",
    content:
      "We ship to over 40 countries worldwide. International orders are dispatched within 5–7 business days and typically arrive within 10–14 business days depending on destination. All shipments include full insurance and require signature upon delivery.",
  },
  {
    title: "Custom & Made-to-Order",
    content:
      "Bespoke and made-to-order pieces require 4–8 weeks for crafting. You will receive progress updates and a confirmed delivery date upon order confirmation. Rush commissions may be available — enquire with your concierge.",
  },
  {
    title: "Packaging",
    content:
      "Every Aurelia piece arrives in our signature champagne velvet box within a rigid outer case. Discreet, unbranded outer packaging is available upon request for gift deliveries.",
  },
  {
    title: "Insurance & Tracking",
    content:
      "All shipments are fully insured for the declared value of the piece. Tracking details are sent via email and SMS once your order dispatches. We recommend inspecting your piece upon delivery and contacting us within 48 hours of any concern.",
  },
];

export default function ShippingPolicyPage() {
  return (
    <>
      <PageHero eyebrow="Policies" title="Shipping" description="Insured delivery, worldwide." />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-10">
          <Reveal>
            <p className="text-sm text-soft-grey leading-relaxed mb-12">
              Last updated: January 2026. {BRAND.name} is committed to delivering your
              piece with the same care it was crafted with.
            </p>
          </Reveal>
          <div className="space-y-12">
            {SECTIONS.map((section, i) => (
              <Reveal key={section.title} delay={i * 0.06}>
                <article>
                  <h2 className="font-display text-xl text-champagne">{section.title}</h2>
                  <p className="mt-4 text-soft-grey leading-relaxed">{section.content}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3}>
            <p className="mt-16 text-sm text-soft-grey">
              Questions?{" "}
              <Link href="/contact" className="text-gold hover:underline">
                Contact our concierge
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
