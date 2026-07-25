import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { ComingSoonContent } from "@/components/layout/coming-soon-content";
import { BRAND } from "@/lib/constants";

interface ComingSoonPageProps {
  eyebrow: string;
  title: string;
  description: string;
  features?: string[];
}

export function buildComingSoonMetadata(
  title: string,
  description: string
): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: `${title} · ${BRAND.name}`,
      description,
    },
  };
}

export function ComingSoonPage({
  eyebrow,
  title,
  description,
  features,
}: ComingSoonPageProps) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} description={description} centered />
      <ComingSoonContent features={features} />
    </>
  );
}
