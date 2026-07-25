"use client";

import Link from "next/link";
import Image from "next/image";
import { X, Minus, Plus } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } =
    useCartStore();
  const total = subtotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[70] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />
          <motion.aside
            className="fixed right-0 top-0 z-[71] flex h-full w-full max-w-md flex-col border-l border-gold/15 bg-charcoal"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
          >
            <div className="flex items-center justify-between border-b border-white/5 px-6 py-5">
              <h2 className="font-display text-xl text-champagne">Your Bag</h2>
              <button onClick={closeCart} aria-label="Close cart">
                <X className="h-5 w-5 text-soft-grey hover:text-gold" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 scrollbar-thin">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <p className="text-soft-grey">Your bag is empty.</p>
                  <Button asChild variant="outline" className="mt-6" onClick={closeCart}>
                    <Link href="/collections">Explore Collections</Link>
                  </Button>
                </div>
              ) : (
                <ul className="space-y-6">
                  {items.map((item) => (
                    <li key={item.product.id} className="flex gap-4">
                      <div className="relative h-24 w-20 overflow-hidden bg-background">
                        <Image
                          src={item.product.images[0]}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex justify-between gap-2">
                          <Link
                            href={`/products/${item.product.slug}`}
                            onClick={closeCart}
                            className="text-sm text-champagne hover:text-gold"
                          >
                            {item.product.name}
                          </Link>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="text-soft-grey hover:text-gold"
                            aria-label="Remove"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-soft-grey">
                          {formatPrice(item.product.price)}
                        </p>
                        <div className="mt-3 flex items-center gap-3">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="border border-white/10 p-1 text-soft-grey hover:border-gold/40"
                            aria-label="Decrease"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="text-sm tabular-nums">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="border border-white/10 p-1 text-soft-grey hover:border-gold/40"
                            aria-label="Increase"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-white/5 px-6 py-6">
                <div className="mb-4 flex justify-between text-sm">
                  <span className="text-soft-grey">Subtotal</span>
                  <span className="text-champagne">{formatPrice(total)}</span>
                </div>
                <Button asChild className="w-full" onClick={closeCart}>
                  <Link href="/checkout">Secure Checkout</Link>
                </Button>
                <Button
                  asChild
                  variant="ghost"
                  className="mt-2 w-full"
                  onClick={closeCart}
                >
                  <Link href="/cart">View Bag</Link>
                </Button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
