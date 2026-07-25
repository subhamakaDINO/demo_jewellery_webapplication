import type { MetadataRoute } from "next";
import { COLLECTIONS, PRODUCTS } from "@/lib/constants";

const BASE = process.env.NEXT_PUBLIC_SITE_URL || "https://aurelia.jewellery";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/collections",
    "/shop",
    "/about",
    "/custom",
    "/appointment",
    "/contact",
    "/cart",
    "/wishlist",
    "/compare",
    "/auth/login",
    "/auth/register",
    "/policies/shipping",
    "/policies/returns",
    "/policies/privacy",
    "/policies/terms",
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  const collections = COLLECTIONS.map((c) => ({
    url: `${BASE}/collections/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const products = PRODUCTS.map((p) => ({
    url: `${BASE}/products/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...collections, ...products];
}
