import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Reveal } from "@/components/experience/reveal";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${BRAND.name} collects, uses, and protects your personal information.`,
};

const SECTIONS = [
  {
    title: "Information We Collect",
    content:
      "We collect information you provide directly — name, email, phone, shipping address, and payment details — when you create an account, place an order, book an appointment, or contact us. We also collect usage data through cookies and analytics to improve your experience.",
  },
  {
    title: "How We Use Your Information",
    content:
      "Your information is used to process orders, provide customer service, send order updates, personalise recommendations, and — with your consent — share news about new collections and events. We never sell your personal data to third parties.",
  },
  {
    title: "Data Security",
    content:
      "All payment transactions are encrypted via PCI-DSS compliant processors. Personal data is stored on secure servers with access restricted to authorised personnel. We conduct regular security audits.",
  },
  {
    title: "Cookies",
    content:
      "We use essential cookies for site functionality and optional analytics cookies to understand how visitors use our site. You may manage cookie preferences through your browser settings.",
  },
  {
    title: "Your Rights",
    content:
      "You may request access to, correction of, or deletion of your personal data at any time by contacting privacy@aurelia.jewellery. Residents of applicable jurisdictions may exercise additional rights under local data protection laws.",
  },
  {
    title: "Contact",
    content:
      "For privacy-related enquiries, contact our Data Protection Officer at privacy@aurelia.jewellery.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero eyebrow="Policies" title="Privacy" description="Your trust, protected." />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-10">
          <Reveal>
            <p className="text-sm text-soft-grey leading-relaxed mb-12">
              Last updated: January 2026. {BRAND.name} respects your privacy and is
              committed to transparency.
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
              See also our{" "}
              <Link href="/policies/terms" className="text-gold hover:underline">
                Terms of Service
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
