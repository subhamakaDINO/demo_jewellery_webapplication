"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Search, ShoppingBag, Menu, X, User } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/lib/constants";
import { useCartStore } from "@/store/cart";
import { useWishlistStore, useUIStore } from "@/store/ui";
import { cn } from "@/lib/utils";

const LEFT_LINKS = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Collections" },
  { href: "/collections/engagement", label: "Engagement" },
  { href: "/collections/wedding", label: "Wedding" },
];

const RIGHT_LINKS = [
  { href: "/about", label: "About" },
  { href: "/custom", label: "Atelier" },
  { href: "/appointment", label: "Appointment" },
];

const navLinkClass =
  "text-[11px] font-medium tracking-[0.22em] uppercase text-champagne/85 transition-colors duration-300 hover:text-gold";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const itemCount = useCartStore((s) => s.itemCount());
  const openCart = useCartStore((s) => s.openCart);
  const wishlistCount = useWishlistStore((s) => s.ids.length);
  const { mobileNavOpen, setMobileNavOpen, setSearchOpen, preloaderDone } =
    useUIStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={false}
        animate={
          preloaderDone ? { y: 0, opacity: 1 } : { y: -16, opacity: 0 }
        }
        transition={{ duration: 0.55, delay: preloaderDone ? 0.05 : 0, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-white/[0.06] bg-background/80 py-3 backdrop-blur-xl"
            : "bg-transparent py-6"
        )}
      >
        <div className="mx-auto grid max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-6 md:px-12 lg:px-16">
          {/* Left links */}
          <nav className="hidden items-center gap-7 lg:flex xl:gap-8">
            {LEFT_LINKS.map((link) => (
              <Link key={link.href} href={link.href} className={navLinkClass}>
                {link.label}
              </Link>
            ))}
          </nav>

          <button
            className="justify-self-start text-champagne lg:hidden"
            onClick={() => setMobileNavOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>

          {/* Center brand */}
          <Link
            href="/"
            className="justify-self-center font-canela text-[1.75rem] font-medium tracking-[0.38em] text-gold transition-opacity hover:opacity-80 md:text-[2rem]"
          >
            {BRAND.name}
          </Link>

          {/* Right: links + icons */}
          <div className="flex items-center justify-end gap-6 md:gap-8">
            <nav className="hidden items-center gap-7 lg:flex xl:gap-8">
              {RIGHT_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className={navLinkClass}>
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="text-champagne/70 transition-colors hover:text-gold"
              >
                <Search className="h-4 w-4" strokeWidth={1.75} />
              </button>
              <Link
                href="/account"
                aria-label="Account"
                className="hidden text-champagne/70 transition-colors hover:text-gold sm:block"
              >
                <User className="h-4 w-4" strokeWidth={1.75} />
              </Link>
              <Link
                href="/wishlist"
                aria-label="Wishlist"
                className="relative text-champagne/70 transition-colors hover:text-gold"
              >
                <Heart className="h-4 w-4" strokeWidth={1.75} />
                {wishlistCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gold text-[8px] font-medium text-background">
                    {wishlistCount}
                  </span>
                )}
              </Link>
              <button
                onClick={openCart}
                aria-label="Cart"
                className="relative text-champagne/70 transition-colors hover:text-gold"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.75} />
                {itemCount > 0 && (
                  <span className="absolute -right-2 -top-2 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-gold text-[8px] font-medium text-background">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileNavOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-background lg:hidden"
          >
            <div className="flex items-center justify-between px-6 py-6">
              <span className="font-canela text-2xl font-medium tracking-[0.35em] text-gold">
                {BRAND.name}
              </span>
              <button onClick={() => setMobileNavOpen(false)} aria-label="Close menu">
                <X className="h-5 w-5 text-champagne" strokeWidth={1.25} />
              </button>
            </div>
            <nav className="flex flex-col gap-7 px-8 pt-12">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileNavOpen(false)}
                    className="font-canela text-3xl tracking-wide text-champagne hover:text-gold"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
