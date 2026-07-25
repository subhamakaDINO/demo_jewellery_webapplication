"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { BRAND, COLLECTIONS } from "@/lib/constants";
import { newsletterSchema } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { z } from "zod";

type NewsletterForm = z.infer<typeof newsletterSchema>;

export function Footer() {
  const form = useForm<NewsletterForm>({
    resolver: zodResolver(newsletterSchema),
  });

  const onSubmit = form.handleSubmit(() => {
    toast.success("Welcome to the Aurelia circle.");
    form.reset();
  });

  return (
    <footer className="relative border-t border-gold/10 bg-charcoal">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="font-canela text-3xl tracking-[0.3em] text-gold"
            >
              {BRAND.name}
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-soft-grey">
              {BRAND.description}
            </p>
            <form onSubmit={onSubmit} className="mt-8 flex gap-2 max-w-md">
              <Input
                placeholder="Email for private previews"
                {...form.register("email")}
                aria-label="Newsletter email"
              />
              <Button type="submit" size="sm">
                Join
              </Button>
            </form>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs tracking-[0.25em] uppercase text-gold mb-5">
              Collections
            </h4>
            <ul className="space-y-3">
              {COLLECTIONS.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link
                    href={`/collections/${c.slug}`}
                    className="text-sm text-soft-grey hover:text-champagne transition-colors"
                  >
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs tracking-[0.25em] uppercase text-gold mb-5">
              Maison
            </h4>
            <ul className="space-y-3 text-sm text-soft-grey">
              <li>
                <Link href="/about" className="hover:text-champagne">
                  About
                </Link>
              </li>
              <li>
                <Link href="/custom" className="hover:text-champagne">
                  Custom Jewellery
                </Link>
              </li>
              <li>
                <Link href="/appointment" className="hover:text-champagne">
                  Book Appointment
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-champagne">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-champagne">
                  Account
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs tracking-[0.25em] uppercase text-gold mb-5">
              Policies
            </h4>
            <ul className="space-y-3 text-sm text-soft-grey">
              <li>
                <Link href="/policies/shipping" className="hover:text-champagne">
                  Shipping
                </Link>
              </li>
              <li>
                <Link href="/policies/returns" className="hover:text-champagne">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="/policies/privacy" className="hover:text-champagne">
                  Privacy
                </Link>
              </li>
              <li>
                <Link href="/policies/terms" className="hover:text-champagne">
                  Terms
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xs tracking-[0.25em] uppercase text-gold mb-5">
              Atelier
            </h4>
            <p className="text-sm text-soft-grey leading-relaxed">
              {BRAND.email}
              <br />
              {BRAND.phone}
            </p>
            <div className="mt-6 flex gap-4">
              {[
                { label: "Instagram", href: "https://instagram.com" },
                { label: "Facebook", href: "https://facebook.com" },
                { label: "Pinterest", href: "https://pinterest.com" },
                { label: "LinkedIn", href: "https://linkedin.com" },
                { label: "YouTube", href: "https://youtube.com" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] tracking-[0.15em] uppercase text-soft-grey transition-colors hover:text-gold"
                  aria-label={s.label}
                >
                  {s.label.slice(0, 2)}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/5 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="text-xs text-soft-grey/70 tracking-wider">
            © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
          </p>
          <p className="text-xs text-soft-grey/50 tracking-[0.2em] uppercase">
            Crafted for Forever
          </p>
        </div>
      </div>
    </footer>
  );
}
