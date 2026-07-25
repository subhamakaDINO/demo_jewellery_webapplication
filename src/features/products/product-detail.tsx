"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  Share2,
  GitCompareArrows,
  ShoppingBag,
  RotateCw,
  ZoomIn,
  Star,
  Gift,
  PenLine,
  Shield,
  Truck,
} from "lucide-react";
import { toast } from "sonner";
import type { Product, Review } from "@/types";
import { formatPrice, cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import {
  useWishlistStore,
  useCompareStore,
  useRecentlyViewedStore,
} from "@/store/ui";
import { getProductsByIds } from "@/services/products";
import { Button } from "@/components/ui/button";
import { Input, Textarea, Label } from "@/components/ui/input";
import { ProductCard } from "@/features/products/product-card";
import { Reveal } from "@/components/experience/reveal";

const MOCK_REVIEWS: Review[] = [
  {
    id: "r1",
    productId: "",
    customerName: "Ananya Mehta",
    customerAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    rating: 5,
    title: "Beyond expectations",
    body: "The craftsmanship is extraordinary. Every facet catches light differently — it feels alive on the hand.",
    createdAt: "2025-11-12",
  },
  {
    id: "r2",
    productId: "",
    customerName: "Rahul Sharma",
    rating: 5,
    title: "A true heirloom",
    body: "Purchased for our engagement. The atelier team guided us through every detail. Arrived in packaging worthy of the piece itself.",
    createdAt: "2025-10-28",
  },
  {
    id: "r3",
    productId: "",
    customerName: "Isabelle Laurent",
    customerAvatar:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&q=80",
    rating: 4,
    title: "Quiet luxury",
    body: "Understated elegance. The weight and finish feel substantial without being ostentatious.",
    createdAt: "2025-09-15",
  },
];

function formatMetal(metal: string): string {
  return metal.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function formatAvailability(avail: string): string {
  return avail.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

interface ProductDetailProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetail({
  product,
  relatedProducts,
}: ProductDetailProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const [show360, setShow360] = useState(false);
  const [engraving, setEngraving] = useState("");
  const [giftWrap, setGiftWrap] = useState(false);
  const [giftMessage, setGiftMessage] = useState("");

  const addItem = useCartStore((s) => s.addItem);
  const { toggle: toggleWishlist, has: isWishlisted } = useWishlistStore();
  const compare = useCompareStore();
  const addRecent = useRecentlyViewedStore((s) => s.add);
  const recentIds = useRecentlyViewedStore((s) => s.ids);

  const recentlyViewedProducts = getProductsByIds(
    recentIds.filter((id) => id !== product.id)
  ).slice(0, 4);

  useEffect(() => {
    addRecent(product.id);
  }, [product.id, addRecent]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("view") === "360") setShow360(true);
  }, []);

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      await navigator.share({
        title: product.name,
        text: product.shortDescription,
        url,
      });
    } else {
      await navigator.clipboard.writeText(url);
      toast.success("Link copied to clipboard");
    }
  };

  const handleAddToCart = () => {
    addItem(product, {
      engraving: engraving.trim() || undefined,
      giftWrap,
      giftMessage: giftMessage.trim() || undefined,
    });
    toast.success("Added to your bag");
  };

  const reviews = MOCK_REVIEWS.map((r) => ({ ...r, productId: product.id }));

  return (
    <div>
      <section className="pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <nav className="mb-8 text-xs tracking-wider text-soft-grey">
            <Link href="/collections" className="hover:text-gold transition-colors">
              Collections
            </Link>
            <span className="mx-2">/</span>
            <Link
              href={`/collections/${product.collection}`}
              className="hover:text-gold transition-colors capitalize"
            >
              {product.collection}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-champagne">{product.name}</span>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 xl:gap-24">
            {/* Gallery */}
            <div className="space-y-4">
              <div
                className={cn(
                  "relative aspect-square overflow-hidden bg-charcoal cursor-zoom-in",
                  zoomed && "cursor-zoom-out"
                )}
                onClick={() => setZoomed(!zoomed)}
              >
                {show360 ? (
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-charcoal">
                    <RotateCw className="h-12 w-12 text-gold animate-spin" style={{ animationDuration: "8s" }} />
                    <p className="mt-4 text-xs tracking-[0.25em] uppercase text-soft-grey">
                      360° Viewer
                    </p>
                    <p className="mt-2 text-sm text-soft-grey/70">
                      Interactive view coming soon
                    </p>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShow360(false);
                      }}
                      className="mt-6 text-xs tracking-[0.2em] uppercase text-gold hover:text-gold-accent"
                    >
                      Back to Gallery
                    </button>
                  </div>
                ) : (
                  <Image
                    src={product.images[activeImage]}
                    alt={`${product.name} — view ${activeImage + 1}`}
                    fill
                    className={cn(
                      "object-cover transition-transform duration-500",
                      zoomed && "scale-150"
                    )}
                    sizes="(max-width:1024px) 100vw, 50vw"
                    priority
                  />
                )}
                {!show360 && (
                  <div className="absolute right-4 top-4 flex gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setZoomed(!zoomed);
                      }}
                      className="flex h-10 w-10 items-center justify-center bg-background/70 backdrop-blur border border-white/10 hover:border-gold/40"
                      aria-label="Toggle zoom"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setShow360(true);
                      }}
                      className="flex h-10 w-10 items-center justify-center bg-background/70 backdrop-blur border border-white/10 hover:border-gold/40"
                      aria-label="360 view"
                    >
                      <RotateCw className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>

              <div className="flex gap-3 overflow-x-auto scrollbar-thin pb-2">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setActiveImage(i);
                      setShow360(false);
                    }}
                    className={cn(
                      "relative h-20 w-20 shrink-0 overflow-hidden border-2 transition-colors",
                      activeImage === i && !show360
                        ? "border-gold"
                        : "border-transparent hover:border-gold/40"
                    )}
                  >
                    <Image
                      src={img}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="lg:pt-4">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                {product.limitedEdition && (
                  <span className="text-[10px] tracking-[0.25em] uppercase text-gold border border-gold/30 px-2 py-1">
                    Limited Edition
                  </span>
                )}
                <span className="text-[10px] tracking-[0.25em] uppercase text-soft-grey">
                  SKU {product.sku}
                </span>
              </div>

              <h1 className="font-canela text-4xl md:text-5xl text-champagne leading-tight">
                {product.name}
              </h1>

              <div className="mt-4 flex items-center gap-4">
                {product.rating && (
                  <div className="flex items-center gap-1.5">
                    <div className="flex">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "h-3.5 w-3.5",
                            i < Math.floor(product.rating!)
                              ? "fill-gold text-gold"
                              : "text-soft-grey/40"
                          )}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-soft-grey">
                      {product.rating} ({product.reviewCount} reviews)
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-baseline gap-4">
                <span className="font-display text-3xl text-champagne">
                  {formatPrice(product.price, product.currency)}
                </span>
                {product.compareAtPrice && (
                  <span className="text-lg text-soft-grey line-through">
                    {formatPrice(product.compareAtPrice, product.currency)}
                  </span>
                )}
              </div>

              <p className="mt-6 text-soft-grey leading-relaxed">
                {product.description}
              </p>

              {/* Specifications */}
              <div className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-white/5 pt-10">
                <Spec label="Metal" value={formatMetal(product.metal)} />
                <Spec label="Purity" value={product.purity} />
                <Spec
                  label="Weight"
                  value={`${product.weight}${product.weightUnit}`}
                />
                {product.stone && (
                  <Spec label="Stone" value={product.stone} />
                )}
                {product.stoneCarat && (
                  <Spec label="Carat" value={`${product.stoneCarat} ct`} />
                )}
                {product.certificate && (
                  <Spec label="Certificate" value={product.certificate} />
                )}
                {product.dimensions && (
                  <Spec label="Dimensions" value={product.dimensions} />
                )}
                <Spec
                  label="Availability"
                  value={formatAvailability(product.availability)}
                />
              </div>

              {/* Engraving */}
              {product.engravingAvailable && (
                <div className="mt-10 border-t border-white/5 pt-10">
                  <div className="flex items-center gap-2 mb-4">
                    <PenLine className="h-4 w-4 text-gold" />
                    <Label className="mb-0">Personal Engraving</Label>
                  </div>
                  <Input
                    placeholder="Enter engraving text (max 20 characters)"
                    maxLength={20}
                    value={engraving}
                    onChange={(e) => setEngraving(e.target.value)}
                  />
                  <p className="mt-2 text-xs text-soft-grey">
                    Complimentary engraving · 3–5 business days additional
                  </p>
                </div>
              )}

              {/* Gift Wrap */}
              <div className="mt-8">
                <label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={giftWrap}
                    onChange={(e) => setGiftWrap(e.target.checked)}
                    className="mt-1 accent-gold"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <Gift className="h-4 w-4 text-gold" />
                      <span className="text-sm text-champagne group-hover:text-gold transition-colors">
                        Signature Gift Wrap
                      </span>
                      <span className="text-xs text-soft-grey">+ ₹2,500</span>
                    </div>
                    <p className="mt-1 text-xs text-soft-grey">
                      Champagne velvet box with gold foil ribbon
                    </p>
                  </div>
                </label>
                {giftWrap && (
                  <div className="mt-4">
                    <Label>Gift Message</Label>
                    <Textarea
                      placeholder="Your personal message..."
                      value={giftMessage}
                      onChange={(e) => setGiftMessage(e.target.value)}
                      maxLength={200}
                    />
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button
                  size="lg"
                  className="flex-1"
                  onClick={handleAddToCart}
                  disabled={product.availability === "sold_out"}
                >
                  <ShoppingBag className="h-4 w-4" />
                  {product.availability === "sold_out"
                    ? "Sold Out"
                    : "Add to Bag"}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    toggleWishlist(product.id);
                    toast.success(
                      isWishlisted(product.id)
                        ? "Removed from wishlist"
                        : "Added to wishlist"
                    );
                  }}
                  aria-label="Wishlist"
                >
                  <Heart
                    className={cn(
                      "h-4 w-4",
                      isWishlisted(product.id) && "fill-gold text-gold"
                    )}
                  />
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => {
                    if (compare.has(product.id)) compare.remove(product.id);
                    else compare.add(product);
                    toast.success("Compare list updated");
                  }}
                  aria-label="Compare"
                >
                  <GitCompareArrows className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="lg" onClick={handleShare} aria-label="Share">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>

              {/* Trust badges */}
              <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 border-t border-white/5 pt-10">
                <TrustBadge icon={Shield} text="Lifetime Warranty" />
                <TrustBadge icon={Truck} text="Insured Worldwide Shipping" />
                <TrustBadge icon={Gift} text="Luxury Packaging" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="border-t border-white/5 py-20 md:py-28">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <Reveal>
            <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
              Clientele
            </p>
            <h2 className="font-canela text-3xl md:text-4xl text-champagne mb-12">
              Reviews
            </h2>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3">
            {reviews.map((review, i) => (
              <Reveal key={review.id} delay={i * 0.1}>
                <article className="border-l border-gold/30 pl-6">
                  <div className="flex mb-3">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className={cn(
                          "h-3 w-3",
                          j < review.rating
                            ? "fill-gold text-gold"
                            : "text-soft-grey/30"
                        )}
                      />
                    ))}
                  </div>
                  <h3 className="font-display text-lg text-champagne mb-2">
                    {review.title}
                  </h3>
                  <p className="text-sm text-soft-grey leading-relaxed mb-4">
                    {review.body}
                  </p>
                  <p className="text-xs tracking-wider text-soft-grey/70">
                    {review.customerName}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Recommended */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-white/5 py-20 md:py-28">
          <div className="mx-auto max-w-[1600px] px-5 md:px-10">
            <Reveal>
              <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
                Curated For You
              </p>
              <h2 className="font-canela text-3xl md:text-4xl text-champagne mb-12">
                You May Also Adore
              </h2>
            </Reveal>
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Recently Viewed */}
      {recentlyViewedProducts.length > 0 && (
        <section className="border-t border-white/5 py-20 md:py-28">
          <div className="mx-auto max-w-[1600px] px-5 md:px-10">
            <Reveal>
              <p className="text-[11px] tracking-[0.35em] uppercase text-gold mb-4">
                Continue Exploring
              </p>
              <h2 className="font-canela text-3xl md:text-4xl text-champagne mb-12">
                Recently Viewed
              </h2>
            </Reveal>
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {recentlyViewedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] tracking-[0.25em] uppercase text-gold mb-1">
        {label}
      </dt>
      <dd className="text-sm text-champagne">{value}</dd>
    </div>
  );
}

function TrustBadge({
  icon: Icon,
  text,
}: {
  icon: React.ComponentType<{ className?: string }>;
  text: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="h-4 w-4 text-gold shrink-0" />
      <span className="text-xs tracking-wider text-soft-grey">{text}</span>
    </div>
  );
}
