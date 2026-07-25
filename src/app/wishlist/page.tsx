import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import {
  WishlistPageClient,
  WishlistPageHeader,
} from "@/features/wishlist/wishlist-page-client";

export const metadata: Metadata = {
  title: "Wishlist",
  description: `View your saved luxury jewellery at ${BRAND.name}.`,
  robots: { index: false },
};

export default function WishlistPage() {
  return (
    <div className="min-h-screen pt-28 pb-24 md:pt-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <WishlistPageHeader />
        <WishlistPageClient />
      </div>
    </div>
  );
}
