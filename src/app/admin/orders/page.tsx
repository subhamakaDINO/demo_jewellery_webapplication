import Link from "next/link";
import { PageHeader } from "@/components/dashboard/page-header";
import { PaymentBadge, StatusBadge } from "@/components/dashboard/status-badge";
import { MOCK_ORDERS } from "@/lib/mock-dashboard-data";
import { formatDate, formatPrice } from "@/lib/utils";

export default function AdminOrdersPage() {
  return (
    <div>
      <PageHeader
        title="Orders"
        description="Manage all customer orders across the atelier."
      />

      <div className="overflow-x-auto rounded-sm border border-white/5">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="border-b border-white/5 bg-charcoal/60">
            <tr>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Order #
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Customer
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Date
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Items
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Payment
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Status
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Tracking
              </th>
              <th className="px-4 py-3 text-right text-[10px] uppercase tracking-wider text-soft-grey">
                Total
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {MOCK_ORDERS.map((order) => (
              <tr
                key={order.id}
                className="transition-colors hover:bg-charcoal/30"
              >
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/orders/${order.id}`}
                    className="font-medium text-gold hover:text-gold-accent"
                  >
                    {order.orderNumber}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  <p className="text-champagne">{order.customerName}</p>
                  <p className="text-xs text-soft-grey">{order.customerEmail}</p>
                </td>
                <td className="px-4 py-3 text-soft-grey">
                  {formatDate(order.createdAt)}
                </td>
                <td className="px-4 py-3 text-soft-grey">
                  {order.items.length}
                </td>
                <td className="px-4 py-3">
                  <PaymentBadge status={order.paymentStatus} />
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={order.status} />
                </td>
                <td className="px-4 py-3 font-mono text-xs text-soft-grey">
                  {order.trackingNumber ?? "—"}
                </td>
                <td className="px-4 py-3 text-right text-champagne">
                  {formatPrice(order.total)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
