import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import {
  CheckoutPageClient,
  CheckoutPageHeader,
} from "@/features/checkout/checkout-page-client";

export const metadata: Metadata = {
  title: "Checkout",
  description: `Complete your secure checkout at ${BRAND.name}.`,
  robots: { index: false },
};

export default function CheckoutPage() {
  return (
    <div className="min-h-screen pt-28 pb-24 md:pt-36">
      <div className="mx-auto max-w-[1200px] px-5 md:px-10">
        <CheckoutPageHeader />
        <CheckoutPageClient />
      </div>
    </div>
  );
}
