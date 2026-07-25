import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { MOCK_COUPONS } from "@/lib/mock-dashboard-data";
import { formatDate } from "@/lib/utils";

export default function AdminCouponsPage() {
  return (
    <div>
      <PageHeader
        title="Coupons"
        description="Promotional codes and discount campaigns."
        action={<Button size="sm">Create Coupon</Button>}
      />

      <div className="overflow-hidden rounded-sm border border-white/5">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/5 bg-charcoal/60">
            <tr>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Code
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Type
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Value
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Min Order
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Expires
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {MOCK_COUPONS.map((coupon) => (
              <tr
                key={coupon.code}
                className="transition-colors hover:bg-charcoal/30"
              >
                <td className="px-4 py-3 font-mono text-gold">{coupon.code}</td>
                <td className="px-4 py-3 capitalize text-soft-grey">
                  {coupon.type}
                </td>
                <td className="px-4 py-3 text-champagne">
                  {coupon.type === "percentage"
                    ? `${coupon.value}%`
                    : `₹${coupon.value.toLocaleString("en-IN")}`}
                </td>
                <td className="px-4 py-3 text-soft-grey">
                  {coupon.minOrder
                    ? `₹${coupon.minOrder.toLocaleString("en-IN")}`
                    : "—"}
                </td>
                <td className="px-4 py-3 text-soft-grey">
                  {coupon.expiresAt ? formatDate(coupon.expiresAt) : "—"}
                </td>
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
