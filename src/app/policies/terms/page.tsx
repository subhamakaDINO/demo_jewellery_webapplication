import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/experience/reveal";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms and conditions for using ${BRAND.name} website and services.`,
};

const SECTIONS = [
  {
    title: "Acceptance of Terms",
    content:
      `By accessing or using the ${BRAND.name} website, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.`,
  },
  {
    title: "Products & Pricing",
    content:
      "All prices are listed in Indian Rupees (INR) unless otherwise stated and are subject to change without notice. Product images are representative; natural stones may vary slightly in colour and inclusion. We reserve the right to limit quantities.",
  },
  {
    title: "Orders & Payment",
    content:
      "An order constitutes an offer to purchase. We reserve the right to accept or decline any order. Payment must be received in full before dispatch. We accept major credit cards, UPI, net banking, and select digital wallets.",
  },
  {
    title: "Intellectual Property",
    content:
      "All content on this website — including designs, photography, text, and logos — is the property of Aurelia Jewellery Pvt. Ltd. and protected by copyright and trademark law. Reproduction without written consent is prohibited.",
  },
  {
    title: "Limitation of Liability",
    content:
      "To the fullest extent permitted by law, Aurelia shall not be liable for indirect, incidental, or consequential damages arising from use of our website or products. Our liability is limited to the purchase price of the item in question.",
  },
  {
    title: "Governing Law",
    content:
      "These terms are governed by the laws of India. Disputes shall be subject to the exclusive jurisdiction of courts in Mumbai, Maharashtra.",
  },
];

export default function TermsPolicyPage() {
  return (
    <>
      <PageHero eyebrow="Policies" title="Terms" description="The agreement between us." />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-10">
          <Reveal>
            <p className="text-sm text-soft-grey leading-relaxed mb-12">
              Last updated: January 2026. Please read these terms carefully before using
              our services.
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
              Read our{" "}
              <Link href="/policies/privacy" className="text-gold hover:underline">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link href="/policies/returns" className="text-gold hover:underline">
                Returns Policy
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
