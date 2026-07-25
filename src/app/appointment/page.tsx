import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { AppointmentForm } from "@/features/forms/appointment-form";
import { Reveal } from "@/components/experience/reveal";
import { STORES, BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Book Appointment",
  description: `Schedule a private consultation at ${BRAND.name}. In-store visits and video consultations with our jewellery concierges.`,
  openGraph: {
    title: `Appointment · ${BRAND.name}`,
    description: "Reserve your private atelier consultation — in-store or via video.",
  },
};

export default function AppointmentPage() {
  return (
    <>
      <PageHero
        eyebrow="Private Consultation"
        title="Book an Appointment"
        description="An uninterrupted hour with our concierges — explore collections, discuss commissions, or find the perfect piece."
      />
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid gap-16 xl:grid-cols-[320px_1fr]">
            <Reveal>
              <aside className="space-y-6">
                <p className="text-[11px] tracking-[0.35em] uppercase text-gold">
                  Our Maisons
                </p>
                {STORES.map((store) => (
                  <div
                    key={store.id}
                    className="border border-white/5 p-6 transition-colors hover:border-gold/20"
                  >
                    <h3 className="font-display text-sm text-champagne">{store.name}</h3>
                    <p className="mt-2 text-xs text-soft-grey">{store.address}</p>
                    <p className="mt-1 text-xs text-soft-grey">{store.city}</p>
                    <p className="mt-3 text-xs text-gold/80">{store.hours}</p>
                  </div>
                ))}
              </aside>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="glass p-8 md:p-12">
                <AppointmentForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
