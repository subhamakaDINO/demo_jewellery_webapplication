import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Order Confirmed",
  robots: { index: false },
};

export default async function OrderConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;
  const orderNumber = order || "AM-PENDING";

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 py-32 text-center">
      <p className="text-[11px] tracking-[0.35em] uppercase text-gold">
        Thank You
      </p>
      <h1 className="mt-4 font-canela text-4xl text-champagne md:text-6xl">
        Order confirmed
      </h1>
      <p className="mt-6 text-soft-grey leading-relaxed">
        Your piece is now in the care of our atelier. A confirmation has been
        sent to your email. Reference:
      </p>
      <p className="mt-4 font-display text-2xl text-gold tracking-wider">
        {orderNumber}
      </p>
      <div className="mt-12 flex flex-wrap justify-center gap-4">
        <Button asChild>
          <Link href={`/account/track?q=${orderNumber}`}>Track Order</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/collections">Continue Exploring</Link>
        </Button>
      </div>
    </div>
  );
}
