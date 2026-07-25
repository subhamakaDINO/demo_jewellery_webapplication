import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BRAND } from "@/lib/constants";

export default function NotFound() {
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-5 text-center">
      <p className="text-[11px] tracking-[0.4em] uppercase text-gold">404</p>
      <h1 className="mt-4 font-canela text-5xl text-champagne md:text-7xl">
        Lost in the atelier
      </h1>
      <p className="mt-5 max-w-md text-soft-grey">
        This page does not exist in the {BRAND.name} maison. Return home or
        explore our collections.
      </p>
      <div className="mt-10 flex gap-4">
        <Button asChild>
          <Link href="/">Home</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/collections">Collections</Link>
        </Button>
      </div>
    </div>
  );
}
