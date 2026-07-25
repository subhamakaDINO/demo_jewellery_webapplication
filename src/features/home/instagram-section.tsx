"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { INSTAGRAM_FEED } from "@/lib/constants";
import { Reveal, TextReveal } from "@/components/experience/reveal";

export function InstagramSection() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="py-28 md:py-36 bg-charcoal/30">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="mb-14 text-center">
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
            @aurelia.jewellery
          </p>
          <TextReveal
            text="Instagram Gallery"
            className="font-canela text-4xl md:text-5xl text-champagne justify-center"
            as="h2"
          />
        </div>
        <div className="columns-2 md:columns-4 gap-3 space-y-3">
          {INSTAGRAM_FEED.map((src, i) => (
            <Reveal key={src} delay={i * 0.05} className="break-inside-avoid">
              <button
                onClick={() => setActive(src)}
                className="group relative block w-full overflow-hidden"
                style={{ aspectRatio: i % 3 === 0 ? "3/4" : "1/1" }}
              >
                <Image
                  src={src}
                  alt={`Aurelia Instagram ${i + 1}`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="25vw"
                />
                <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/20 transition-colors duration-500" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <button
              className="absolute right-6 top-6 text-champagne"
              aria-label="Close lightbox"
            >
              <X className="h-6 w-6" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="relative h-[70vh] w-full max-w-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={active} alt="Gallery" fill className="object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
