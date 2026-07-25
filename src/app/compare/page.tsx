import type { Metadata } from "next";
import { BRAND } from "@/lib/constants";
import {
  ComparePageClient,
  ComparePageHeader,
} from "@/features/compare/compare-page-client";

export const metadata: Metadata = {
  title: "Compare",
  description: `Compare luxury jewellery specifications at ${BRAND.name}.`,
  robots: { index: false },
};

export default function ComparePage() {
  return (
    <div className="min-h-screen pt-28 pb-24 md:pt-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <ComparePageHeader />
        <ComparePageClient />
      </div>
    </div>
  );
}
