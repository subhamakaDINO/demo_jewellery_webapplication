"use client";

import Link from "next/link";
import { Mail, Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { Reveal } from "@/components/experience/reveal";
import { ContactForm } from "@/features/forms/contact-form";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { BRAND, FAQ_ITEMS, STORES } from "@/lib/constants";

export function ContactContent() {
  const flagship = STORES[0];

  return (
    <>
      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid gap-16 lg:grid-cols-[1fr_380px]">
            <Reveal>
              <div className="glass p-8 md:p-12">
                <h2 className="font-canela text-2xl text-champagne md:text-3xl">
                  Send a message
                </h2>
                <p className="mt-4 text-sm text-soft-grey">
                  Our concierge team responds within one business day.
                </p>
                <div className="mt-10">
                  <ContactForm />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.12} direction="left">
              <aside className="space-y-6">
                <div className="border border-white/5 p-6">
                  <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-6">
                    Reach Us
                  </p>
                  <ul className="space-y-5">
                    <li>
                      <a
                        href={`mailto:${BRAND.email}`}
                        className="group flex items-start gap-4 text-sm text-soft-grey hover:text-champagne transition-colors"
                      >
                        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
                        <span>{BRAND.email}</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
                        className="group flex items-start gap-4 text-sm text-soft-grey hover:text-champagne transition-colors"
                      >
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
                        <span>{BRAND.phone}</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={`https://wa.me/${BRAND.whatsapp.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start gap-4 text-sm text-soft-grey hover:text-champagne transition-colors"
                      >
                        <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold" strokeWidth={1.25} />
                        <span>WhatsApp Concierge</span>
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="border border-white/5 p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Clock className="h-4 w-4 text-gold" strokeWidth={1.25} />
                    <p className="text-[11px] tracking-[0.35em] uppercase text-gold">
                      Store Hours
                    </p>
                  </div>
                  <p className="text-sm text-champagne">{flagship.name}</p>
                  <p className="mt-2 text-xs text-soft-grey leading-relaxed">
                    {flagship.hours}
                  </p>
                  <Link
                    href="/appointment"
                    className="mt-4 inline-block text-xs tracking-[0.15em] uppercase text-gold hover:underline"
                  >
                    Book after-hours visit →
                  </Link>
                </div>
              </aside>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-white/5">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <Reveal>
            <div className="relative flex aspect-[21/9] min-h-[280px] items-center justify-center overflow-hidden border border-white/5 bg-charcoal/60">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.06),transparent_70%)]" />
              <div className="relative z-10 text-center px-6">
                <MapPin className="mx-auto h-8 w-8 text-gold/60" strokeWidth={1.25} />
                <p className="mt-4 font-canela text-2xl text-champagne">
                  {flagship.address}
                </p>
                <p className="mt-2 text-sm text-soft-grey">{flagship.city}</p>
                <p className="mt-6 text-xs tracking-[0.2em] uppercase text-soft-grey/60">
                  Google Maps integration — coming soon
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <Reveal>
            <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
              Questions
            </p>
            <h2 className="font-canela text-4xl text-champagne md:text-5xl mb-12">
              Frequently Asked
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion type="single" collapsible className="max-w-3xl">
              {FAQ_ITEMS.map((item, i) => (
                <AccordionItem key={item.q} value={`faq-${i}`}>
                  <AccordionTrigger className="font-display text-base">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent>{item.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </section>
    </>
  );
}
