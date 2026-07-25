import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { CustomJewelleryForm } from "@/features/forms/custom-jewellery-form";
import { Reveal } from "@/components/experience/reveal";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Custom Jewellery",
  description: `Commission a bespoke piece with ${BRAND.name}. Private consultations, master artisans, and heirloom-quality craftsmanship.`,
  openGraph: {
    title: `Custom Jewellery · ${BRAND.name}`,
    description: "Begin your bespoke jewellery commission with our design atelier.",
  },
};

export default function CustomPage() {
  return (
    <>
      <PageHero
        eyebrow="Bespoke"
        title="Custom Jewellery"
        description="Your vision, interpreted by master artisans. From first sketch to final polish, every detail is yours."
      />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid gap-16 lg:grid-cols-[1fr_420px] xl:grid-cols-[1fr_480px]">
            <Reveal>
              <div className="glass p-8 md:p-12">
                <h2 className="font-canela text-2xl text-champagne md:text-3xl">
                  Begin your commission
                </h2>
                <p className="mt-4 text-sm text-soft-grey leading-relaxed">
                  Share your vision and our design team will respond within 48 hours with
                  a preliminary consultation proposal.
                </p>
                <div className="mt-10">
                  <CustomJewelleryForm />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15} direction="left">
              <aside className="space-y-8">
                <div className="border border-white/5 p-8">
                  <p className="text-[11px] tracking-[0.35em] uppercase text-gold">
                    The Process
                  </p>
                  <ol className="mt-6 space-y-5">
                    {[
                      "Consultation & mood study",
                      "CAD rendering & approval",
                      "Handcrafting by master karigars",
                      "Stone setting & certification",
                      "White-glove delivery",
                    ].map((step, i) => (
                      <li key={step} className="flex gap-4 text-sm text-soft-grey">
                        <span className="font-canela text-gold/60">{i + 1}.</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="border border-gold/20 bg-gold/5 p-8">
                  <p className="font-canela text-xl text-champagne">
                    Prefer to speak in person?
                  </p>
                  <p className="mt-3 text-sm text-soft-grey">
                    Visit our maison or book a private video consultation with a senior
                    concierge.
                  </p>
                  <Link
                    href="/appointment"
                    className="mt-5 inline-block text-sm tracking-[0.15em] uppercase text-gold hover:underline"
                  >
                    Book Appointment →
                  </Link>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
