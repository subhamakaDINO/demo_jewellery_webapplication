"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";
import { MagneticButton } from "@/components/experience/magnetic-button";
import { GoldDust } from "@/components/experience/reveal";
import { BRAND } from "@/lib/constants";
import { useUIStore } from "@/store/ui";
import { cn } from "@/lib/utils";

const JewelleryScene = dynamic(
  () =>
    import("@/components/3d/jewellery-scene").then((m) => m.JewelleryScene),
  { ssr: false, loading: () => <div className="h-full w-full bg-transparent" /> }
);

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ready = useUIStore((s) => s.preloaderDone);

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-background">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_70%_45%,rgba(212,175,55,0.07),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_20%_80%,rgba(247,243,236,0.03),transparent)]" />

      <GoldDust count={18} />

      {/* Reveal with copy — not before preloader ends */}
      <div
        className={cn(
          "absolute inset-0 z-0 transition-opacity duration-700 ease-out",
          ready ? "opacity-100" : "opacity-0"
        )}
      >
        <div className="absolute inset-0 md:left-[18%] lg:left-[22%]">
          <JewelleryScene className="h-full w-full" />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-t from-background via-transparent to-background/50" />
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[42%] max-w-xl bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-24 bg-gradient-to-l from-background/60 to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1400px] flex-col justify-end px-6 pb-28 pt-28 md:justify-center md:px-12 md:pb-24 lg:px-16">
        <div className="max-w-[28rem] md:max-w-[32rem]">
          <motion.p
            initial={false}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.65, delay: ready ? 0.02 : 0, ease }}
            className="mb-5 text-[10px] tracking-[0.45em] uppercase text-gold-accent"
          >
            Maison de Joaillerie · Est. 1984
          </motion.p>

          <motion.h1
            initial={false}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.75, delay: ready ? 0.08 : 0, ease }}
            className="font-canela text-[3.25rem] leading-[0.92] tracking-[0.08em] text-champagne sm:text-6xl md:text-7xl lg:text-[5.5rem]"
          >
            {BRAND.name}
          </motion.h1>

          <motion.p
            initial={false}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.65, delay: ready ? 0.16 : 0, ease }}
            className="mt-5 font-display text-xl text-champagne/90 md:text-2xl"
          >
            {BRAND.tagline}
          </motion.p>

          <motion.p
            initial={false}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.65, delay: ready ? 0.22 : 0, ease }}
            className="mt-5 max-w-sm text-[15px] leading-[1.7] text-soft-grey"
          >
            Handcrafted luxury jewellery for life&apos;s finest moments.
          </motion.p>

          <motion.div
            initial={false}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: ready ? 0.28 : 0, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <MagneticButton>
              <Link
                href="/collections"
                className="btn-gold inline-flex h-12 items-center px-8 text-[11px] tracking-[0.22em] uppercase text-background"
              >
                Explore Collection
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="/appointment"
                className="group inline-flex h-12 items-center gap-3 border border-white/15 px-7 text-[11px] tracking-[0.22em] uppercase text-champagne transition-colors duration-500 hover:border-gold/50 hover:text-gold"
              >
                Private Consultation
                <span className="block h-px w-6 bg-gold/60 transition-all duration-500 group-hover:w-10" />
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={false}
        animate={ready ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.6, delay: ready ? 0.4 : 0 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-[9px] tracking-[0.4em] uppercase text-soft-grey/70">
            Discover
          </span>
          <motion.div
            animate={
              ready
                ? { y: [0, 6, 0], opacity: [0.4, 1, 0.4] }
                : { y: 0, opacity: 0 }
            }
            transition={{
              repeat: ready ? Infinity : 0,
              duration: 2.2,
              ease: "easeInOut",
            }}
            className="h-10 w-px bg-gradient-to-b from-gold/80 to-transparent"
          />
        </div>
      </motion.div>
    </section>
  );
}
