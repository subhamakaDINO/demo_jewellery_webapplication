import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { PRODUCTS } from "@/lib/constants";

const categories = Array.from(
  new Set(PRODUCTS.map((p) => p.category))
).map((cat) => ({
  name: cat,
  count: PRODUCTS.filter((p) => p.category === cat).length,
}));

export default function AdminCategoriesPage() {
  return (
    <div>
      <PageHeader
        title="Categories"
        description="Organise products by category."
        action={<Button size="sm">Add Category</Button>}
      />

      <div className="overflow-hidden rounded-sm border border-white/5">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/5 bg-charcoal/60">
            <tr>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Category
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Products
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {categories.map((cat) => (
              <tr
                key={cat.name}
                className="transition-colors hover:bg-charcoal/30"
              >
                <td className="px-4 py-3 capitalize text-champagne">
                  {cat.name}
                </td>
                <td className="px-4 py-3 text-soft-grey">{cat.count}</td>
                <td className="px-4 py-3">
                  <Button variant="ghost" size="sm">
                    Edit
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
