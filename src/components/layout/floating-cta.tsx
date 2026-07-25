"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar } from "lucide-react";
import { useLenis } from "@/components/experience/smooth-scroll";

export function FloatingCTA() {
  const pathname = usePathname();
  const lenis = useLenis();
  const [visible, setVisible] = useState(false);
  const onAppointmentPage = pathname === "/appointment";

  useEffect(() => {
    if (onAppointmentPage) {
      setVisible(false);
      return;
    }
    const onScroll = () =>
      setVisible(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onAppointmentPage]);

  return (
    <AnimatePresence>
      {visible && !onAppointmentPage && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.45 }}
          className="fixed bottom-7 right-7 z-40 hidden md:block"
        >
          <Link
            href="/appointment"
            onClick={() => {
              lenis?.scrollTo(0, { immediate: true });
              window.scrollTo(0, 0);
            }}
            className="group flex items-center gap-3 border border-gold/25 bg-background/85 px-5 py-3 text-[10px] tracking-[0.22em] uppercase text-champagne backdrop-blur-md transition-colors hover:border-gold/50"
          >
            <Calendar className="h-3.5 w-3.5 text-gold" strokeWidth={1.25} />
            Book Consultation
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
