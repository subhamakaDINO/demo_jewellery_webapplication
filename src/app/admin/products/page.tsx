import Image from "next/image";
import Link from "next/link";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/constants";
import { formatPrice } from "@/lib/utils";

export default function AdminProductsPage() {
  return (
    <div>
      <PageHeader
        title="Products"
        description="Manage catalogue items, pricing, and availability."
        action={
          <Button size="sm">Add Product</Button>
        }
      />

      <div className="overflow-x-auto rounded-sm border border-white/5">
        <table className="w-full min-w-[800px] text-left text-sm">
          <thead className="border-b border-white/5 bg-charcoal/60">
            <tr>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Product
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                SKU
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Category
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Availability
              </th>
              <th className="px-4 py-3 text-right text-[10px] uppercase tracking-wider text-soft-grey">
                Price
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {PRODUCTS.map((product) => (
              <tr
                key={product.id}
                className="transition-colors hover:bg-charcoal/30"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative size-10 overflow-hidden rounded-sm">
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                    <div>
                      <p className="text-champagne">{product.name}</p>
                      <p className="text-xs capitalize text-soft-grey">
                        {product.metal.replace("_", " ")} · {product.purity}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-soft-grey">
                  {product.sku}
                </td>
                <td className="px-4 py-3 capitalize text-soft-grey">
                  {product.category}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-sm border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-soft-grey">
                    {product.availability.replace("_", " ")}
                  </span>
                </td>
                <td className="px-4 py-3 text-right text-gold">
                  {formatPrice(product.price)}
                </td>
                <td className="px-4 py-3">
                  <Button variant="ghost" size="sm" asChild>
                    <Link href={`/products/${product.slug}`}>View</Link>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
