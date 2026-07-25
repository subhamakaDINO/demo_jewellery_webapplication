import Link from "next/link";
import Image from "next/image";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { MOCK_CUSTOMER, MOCK_ORDERS } from "@/lib/mock-dashboard-data";
import { formatDate, formatPrice } from "@/lib/utils";

export default function AccountOrdersPage() {
  const orders = MOCK_ORDERS.filter((o) => o.customerId === MOCK_CUSTOMER.id);

  return (
    <div>
      <PageHeader
        eyebrow="Your collection"
        title="Orders"
        description="Every piece follows a quiet journey from atelier to you."
      />

      <ul className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
        {orders.map((order) => (
          <li key={order.id}>
            <Link
              href={`/account/orders/${order.id}`}
              className="group flex flex-col gap-6 py-8 transition-colors sm:flex-row sm:items-center"
            >
              <div className="relative aspect-[4/5] w-full shrink-0 overflow-hidden bg-charcoal sm:aspect-square sm:w-28 md:w-36">
                <Image
                  src={order.items[0].product.images[0]}
                  alt={order.items[0].product.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="144px"
                />
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-display text-xl text-champagne group-hover:text-gold md:text-2xl">
                  {order.items[0].product.name}
                </p>
                <p className="mt-2 text-xs tracking-wide text-soft-grey">
                  {order.orderNumber}
                  {order.items.length > 1 &&
                    ` · +${order.items.length - 1} more`}
                </p>
                <p className="mt-1 text-xs text-soft-grey">
                  {formatDate(order.createdAt)}
                </p>
                <div className="mt-4">
                  <StatusBadge status={order.status} />
                </div>
              </div>

              <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end sm:justify-center">
                <p className="font-canela text-xl text-champagne">
                  {formatPrice(order.total)}
                </p>
                <span className="text-[10px] uppercase tracking-[0.25em] text-soft-grey transition-colors group-hover:text-gold">
                  Details →
                </span>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
