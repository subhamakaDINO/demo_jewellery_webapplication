"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import type { Product, ProductAvailability, MetalType } from "@/types";
import { getAllProducts, searchProducts } from "@/services/products";
import { ProductCard } from "@/features/products/product-card";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Reveal } from "@/components/experience/reveal";

type SortOption = "featured" | "price_asc" | "price_desc" | "name" | "rating";

const METAL_OPTIONS: { value: MetalType; label: string }[] = [
  { value: "gold", label: "Gold" },
  { value: "white_gold", label: "White Gold" },
  { value: "rose_gold", label: "Rose Gold" },
  { value: "platinum", label: "Platinum" },
  { value: "silver", label: "Silver" },
];

const AVAILABILITY_OPTIONS: { value: ProductAvailability; label: string }[] = [
  { value: "in_stock", label: "In Stock" },
  { value: "made_to_order", label: "Made to Order" },
  { value: "limited", label: "Limited" },
];

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "name", label: "Name" },
  { value: "rating", label: "Top Rated" },
];

const CATEGORIES = [
  "rings",
  "necklaces",
  "bracelets",
  "earrings",
];

export function ShopBrowse() {
  const allProducts = getAllProducts();
  const [query, setQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [metals, setMetals] = useState<MetalType[]>([]);
  const [availability, setAvailability] = useState<ProductAvailability[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [sort, setSort] = useState<SortOption>("featured");

  const filtered = useMemo(() => {
    let result: Product[] = query.trim()
      ? searchProducts(query)
      : [...allProducts];

    if (metals.length > 0) {
      result = result.filter((p) => metals.includes(p.metal));
    }

    if (availability.length > 0) {
      result = result.filter((p) => availability.includes(p.availability));
    }

    if (categories.length > 0) {
      result = result.filter((p) => categories.includes(p.category));
    }

    switch (sort) {
      case "price_asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price_desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "rating":
        result.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        break;
      default:
        result.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return result;
  }, [allProducts, query, metals, availability, categories, sort]);

  const activeFilterCount =
    metals.length + availability.length + categories.length;

  const clearFilters = () => {
    setMetals([]);
    setAvailability([]);
    setCategories([]);
    setQuery("");
  };

  const toggleMetal = (metal: MetalType) => {
    setMetals((prev) =>
      prev.includes(metal) ? prev.filter((m) => m !== metal) : [...prev, metal]
    );
  };

  const toggleAvailability = (value: ProductAvailability) => {
    setAvailability((prev) =>
      prev.includes(value) ? prev.filter((a) => a !== value) : [...prev, value]
    );
  };

  const toggleCategory = (cat: string) => {
    setCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const FilterPanel = () => (
    <div className="space-y-8">
      <div>
        <h3 className="text-[10px] tracking-[0.25em] uppercase text-gold mb-4">
          Category
        </h3>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => toggleCategory(cat)}
              className={cn(
                "px-3 py-1.5 text-xs tracking-wider capitalize border transition-colors duration-300",
                categories.includes(cat)
                  ? "border-gold text-gold bg-gold/10"
                  : "border-white/10 text-soft-grey hover:border-gold/40"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[10px] tracking-[0.25em] uppercase text-gold mb-4">
          Metal
        </h3>
        <div className="flex flex-wrap gap-2">
          {METAL_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => toggleMetal(opt.value)}
              className={cn(
                "px-3 py-1.5 text-xs tracking-wider border transition-colors duration-300",
                metals.includes(opt.value)
                  ? "border-gold text-gold bg-gold/10"
                  : "border-white/10 text-soft-grey hover:border-gold/40"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-[10px] tracking-[0.25em] uppercase text-gold mb-4">
          Availability
        </h3>
        <div className="flex flex-wrap gap-2">
          {AVAILABILITY_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => toggleAvailability(opt.value)}
              className={cn(
                "px-3 py-1.5 text-xs tracking-wider border transition-colors duration-300",
                availability.includes(opt.value)
                  ? "border-gold text-gold bg-gold/10"
                  : "border-white/10 text-soft-grey hover:border-gold/40"
              )}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          onClick={clearFilters}
          className="text-xs tracking-[0.2em] uppercase text-soft-grey hover:text-gold transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  return (
    <div>
      <Reveal className="mb-10">
        <div className="relative max-w-xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gold" />
          <Input
            placeholder="Search by name, stone, collection..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="pl-11"
          />
        </div>
      </Reveal>

      <div className="mb-10 flex flex-col gap-4 border-b border-white/5 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-soft-grey">
          <span className="text-champagne">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "piece" : "pieces"}
          {query && (
            <>
              {" "}
              for &ldquo;<span className="text-champagne">{query}</span>&rdquo;
            </>
          )}
        </p>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setFiltersOpen(true)}
            className="flex items-center gap-2 text-xs tracking-[0.2em] uppercase text-champagne hover:text-gold transition-colors lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
            {activeFilterCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center bg-gold text-background text-[10px]">
                {activeFilterCount}
              </span>
            )}
          </button>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as SortOption)}
            className="h-10 border border-white/10 bg-charcoal px-4 text-xs tracking-wider text-champagne focus:border-gold/50 focus:outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-12 lg:grid-cols-[240px_1fr]">
        <aside className="hidden lg:block">
          <FilterPanel />
        </aside>

        {filtersOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={() => setFiltersOpen(false)}
            />
            <div className="absolute right-0 top-0 h-full w-full max-w-sm bg-charcoal border-l border-gold/15 p-6 overflow-y-auto">
              <div className="mb-8 flex items-center justify-between">
                <h2 className="font-display text-lg text-champagne">Filters</h2>
                <button onClick={() => setFiltersOpen(false)} aria-label="Close">
                  <X className="h-5 w-5 text-soft-grey" />
                </button>
              </div>
              <FilterPanel />
            </div>
          </div>
        )}

        <div>
          {filtered.length === 0 ? (
            <Reveal className="py-24 text-center">
              <p className="font-canela text-2xl text-champagne mb-3">
                No pieces found
              </p>
              <p className="text-sm text-soft-grey mb-6">
                Try adjusting your search or filters.
              </p>
              <button
                onClick={clearFilters}
                className="text-xs tracking-[0.2em] uppercase text-gold hover:text-gold-accent"
              >
                Reset All
              </button>
            </Reveal>
          ) : (
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
