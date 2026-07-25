import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/experience/reveal";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Returns Policy",
  description: `Returns and exchanges policy for ${BRAND.name} — our commitment to your satisfaction.`,
};

const SECTIONS = [
  {
    title: "14-Day Return Window",
    content:
      "Unworn, undamaged pieces in original packaging may be returned within 14 days of delivery for a full refund or exchange. Pieces must retain all tags, certificates, and hallmark documentation.",
  },
  {
    title: "Exclusions",
    content:
      "Custom commissions, engraved pieces, resized rings, and made-to-order items are final sale and cannot be returned. Earrings and pierced jewellery are non-returnable for hygiene reasons unless defective.",
  },
  {
    title: "Return Process",
    content:
      "Initiate a return by contacting our concierge at atelier@aurelia.jewellery or via your account dashboard. We will arrange insured pickup at no cost within India. International returns require pre-authorisation.",
  },
  {
    title: "Refunds",
    content:
      "Refunds are processed within 7–10 business days of receiving and inspecting the returned piece. Refunds are issued to the original payment method. Shipping charges are non-refundable unless the return is due to our error.",
  },
  {
    title: "Exchanges",
    content:
      "Exchanges for a different size or equivalent value piece are welcomed within the return window. Price differences for upgrades will be charged; downgrades receive store credit.",
  },
];

export default function ReturnsPolicyPage() {
  return (
    <>
      <PageHero eyebrow="Policies" title="Returns" description="Your peace of mind, assured." />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-10">
          <Reveal>
            <p className="text-sm text-soft-grey leading-relaxed mb-12">
              Last updated: January 2026. We stand behind every piece that leaves our
              atelier.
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
              Need assistance?{" "}
              <Link href="/contact" className="text-gold hover:underline">
                Speak with concierge
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
