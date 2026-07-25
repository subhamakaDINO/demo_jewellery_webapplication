import Image from "next/image";
import { PageHeader } from "@/components/dashboard/page-header";
import { PRODUCTS } from "@/lib/constants";

export default function AdminInventoryPage() {
  return (
    <div>
      <PageHeader
        title="Inventory"
        description="Stock levels, made-to-order queue, and SKU management."
      />

      <div className="overflow-x-auto rounded-sm border border-white/5">
        <table className="w-full min-w-[700px] text-left text-sm">
          <thead className="border-b border-white/5 bg-charcoal/60">
            <tr>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Product
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                SKU
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Status
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Stock
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Reorder
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {PRODUCTS.map((product) => {
              const stock =
                product.availability === "in_stock"
                  ? Math.floor(Math.random() * 8) + 2
                  : product.availability === "limited"
                    ? 3
                    : 0;
              return (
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
                      <span className="text-champagne">{product.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-soft-grey">
                    {product.sku}
                  </td>
                  <td className="px-4 py-3 capitalize text-soft-grey">
                    {product.availability.replace("_", " ")}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={
                        stock === 0
                          ? "text-soft-grey"
                          : stock <= 3
                            ? "text-amber-400"
                            : "text-emerald-400"
                      }
                    >
                      {stock === 0 ? "Made to order" : `${stock} units`}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-soft-grey">
                    {stock > 0 && stock <= 3 ? "Low stock" : "—"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
