"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import { useUIStore } from "@/store/ui";
import { PRODUCTS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";
import { Input } from "@/components/ui/input";

export function SearchModal() {
  const { searchOpen, setSearchOpen } = useUIStore();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.collection.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q))
    ).slice(0, 8);
  }, [query]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/80 backdrop-blur-md pt-[12vh] px-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSearchOpen(false)}
        >
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -10, opacity: 0 }}
            className="w-full max-w-2xl border border-gold/20 bg-charcoal p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <Search className="h-5 w-5 text-gold" />
              <Input
                autoFocus
                placeholder="Search jewellery, collections, stones…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="border-0 bg-transparent px-0 text-lg focus-visible:ring-0"
              />
              <button onClick={() => setSearchOpen(false)} aria-label="Close search">
                <X className="h-5 w-5 text-soft-grey" />
              </button>
            </div>
            <ul className="mt-4 max-h-[50vh] overflow-y-auto">
              {results.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/products/${p.slug}`}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between py-3 text-sm text-champagne hover:text-gold border-b border-white/5"
                  >
                    <span>{p.name}</span>
                    <span className="text-soft-grey">{formatPrice(p.price)}</span>
                  </Link>
                </li>
              ))}
              {query && results.length === 0 && (
                <li className="py-8 text-center text-soft-grey text-sm">
                  No pieces found. Try another search.
                </li>
              )}
              {!query && (
                <li className="py-6 text-center text-xs tracking-[0.2em] uppercase text-soft-grey">
                  Begin typing to discover
                </li>
              )}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
