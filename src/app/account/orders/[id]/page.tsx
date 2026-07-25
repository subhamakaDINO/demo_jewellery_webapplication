import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Truck } from "lucide-react";
import { OrderTimeline } from "@/components/dashboard/order-timeline";
import { PaymentBadge, StatusBadge } from "@/components/dashboard/status-badge";
import { MOCK_ORDERS } from "@/lib/mock-dashboard-data";
import { formatDate, formatPrice } from "@/lib/utils";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function AccountOrderDetailPage({ params }: Props) {
  const { id } = await params;
  const order = MOCK_ORDERS.find((o) => o.id === id);

  if (!order) notFound();

  return (
    <div>
      <Link
        href="/account/orders"
        className="mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-soft-grey transition-colors hover:text-gold"
      >
        <ArrowLeft className="size-3" /> Back to orders
      </Link>

      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-2xl text-champagne">
            {order.orderNumber}
          </h1>
          <p className="mt-2 text-sm text-soft-grey">
            Placed on {formatDate(order.createdAt)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={order.status} />
          <PaymentBadge status={order.paymentStatus} />
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
            <h2 className="mb-4 font-display text-lg text-champagne">Items</h2>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 rounded-sm border border-white/5 bg-background/50 p-4"
                >
                  <div className="relative size-20 shrink-0 overflow-hidden rounded-sm">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-champagne">{item.product.name}</p>
                    <p className="mt-1 text-xs text-soft-grey">
                      SKU: {item.product.sku} · Qty: {item.quantity}
                    </p>
                    {item.engraving && (
                      <p className="mt-1 text-xs text-gold">
                        Engraving: {item.engraving}
                      </p>
                    )}
                    {item.giftWrap && (
                      <p className="mt-1 text-xs text-gold">Gift wrapped</p>
                    )}
                  </div>
                  <p className="text-sm text-champagne">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <dl className="mt-6 space-y-2 border-t border-white/5 pt-6 text-sm">
              <div className="flex justify-between text-soft-grey">
                <dt>Subtotal</dt>
                <dd>{formatPrice(order.subtotal)}</dd>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <dt>Discount {order.couponCode && `(${order.couponCode})`}</dt>
                  <dd>-{formatPrice(order.discount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-soft-grey">
                <dt>Tax</dt>
                <dd>{formatPrice(order.tax)}</dd>
              </div>
              <div className="flex justify-between text-soft-grey">
                <dt>Shipping</dt>
                <dd>
                  {order.shipping === 0
                    ? "Complimentary"
                    : formatPrice(order.shipping)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-white/5 pt-2 font-medium text-champagne">
                <dt>Total</dt>
                <dd className="text-gold">{formatPrice(order.total)}</dd>
              </div>
            </dl>
          </section>

          {order.trackingNumber && (
            <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
              <div className="flex items-center gap-3">
                <Truck className="size-5 text-gold" />
                <div>
                  <p className="text-sm text-champagne">Tracking Number</p>
                  <p className="font-mono text-sm text-gold">
                    {order.trackingNumber}
                  </p>
                </div>
              </div>
            </section>
          )}
        </div>

        <div className="space-y-6">
          <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
            <h2 className="mb-4 font-display text-lg text-champagne">
              Order Timeline
            </h2>
            <OrderTimeline
              events={order.timeline}
              currentStatus={order.status}
            />
          </section>

          <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
            <h2 className="mb-4 font-display text-lg text-champagne">
              Shipping Address
            </h2>
            <address className="not-italic text-sm text-soft-grey">
              <p className="text-champagne">{order.shippingAddress.fullName}</p>
              <p className="mt-2">{order.shippingAddress.line1}</p>
              {order.shippingAddress.line2 && (
                <p>{order.shippingAddress.line2}</p>
              )}
              <p>
                {order.shippingAddress.city}, {order.shippingAddress.state}{" "}
                {order.shippingAddress.postalCode}
              </p>
              <p>{order.shippingAddress.country}</p>
              <p className="mt-2">{order.shippingAddress.phone}</p>
            </address>
          </section>
        </div>
      </div>
    </div>
  );
}
