import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/dashboard/page-header";
import { PRODUCTS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";

const wishlistProducts = [PRODUCTS[0], PRODUCTS[1], PRODUCTS[5]];

export default function AccountWishlistPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Saved for later"
        title="Wishlist"
        description="Pieces held close — revisit them when the moment is right."
      />

      {wishlistProducts.length === 0 ? (
        <div className="border-y border-white/[0.06] py-20 text-center">
          <p className="font-canela text-2xl text-champagne">Nothing saved yet</p>
          <p className="mt-3 text-sm text-soft-grey">
            Explore the collections and heart the pieces you love.
          </p>
          <Link
            href="/collections"
            className="mt-8 inline-flex text-[10px] uppercase tracking-[0.25em] text-gold hover:text-champagne"
          >
            Browse collections →
          </Link>
        </div>
      ) : (
        <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {wishlistProducts.map((product) => (
            <li key={product.id} className="group">
              <Link href={`/products/${product.slug}`} className="block">
                <div className="relative aspect-[3/4] overflow-hidden bg-charcoal">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width:768px) 100vw, 33vw"
                  />
                </div>
                <p className="mt-5 font-display text-lg text-champagne group-hover:text-gold">
                  {product.name}
                </p>
                <p className="mt-1 text-sm text-soft-grey">
                  {formatPrice(product.price)}
                </p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
