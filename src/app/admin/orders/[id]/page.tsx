"use client";

import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { use, useState } from "react";
import { ArrowLeft } from "lucide-react";
import { OrderTimeline } from "@/components/dashboard/order-timeline";
import { PaymentBadge, StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MOCK_ORDERS,
  ORDER_STATUS_FLOW,
  ORDER_STATUS_LABELS,
} from "@/lib/mock-dashboard-data";
import type { OrderStatus } from "@/types";
import { formatDate, formatPrice } from "@/lib/utils";

interface Props {
  params: Promise<{ id: string }>;
}

export default function AdminOrderDetailPage({ params }: Props) {
  const { id } = use(params);
  const initial = MOCK_ORDERS.find((o) => o.id === id);

  const [order, setOrder] = useState(initial);
  const [tracking, setTracking] = useState(initial?.trackingNumber ?? "");
  const [notes, setNotes] = useState(initial?.notes ?? "");

  if (!initial || !order) notFound();

  const updateStatus = (status: OrderStatus) => {
    const newEvent = {
      status,
      note: `Status updated to ${ORDER_STATUS_LABELS[status]}`,
      timestamp: new Date().toISOString(),
    };
    setOrder((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        status,
        timeline: [...prev.timeline, newEvent],
        updatedAt: new Date().toISOString(),
      };
    });
  };

  const saveDetails = () => {
    setOrder((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        trackingNumber: tracking || undefined,
        notes: notes || undefined,
      };
    });
  };

  return (
    <div>
      <Link
        href="/admin/orders"
        className="mb-6 inline-flex items-center gap-2 text-xs uppercase tracking-wider text-soft-grey transition-colors hover:text-gold"
      >
        <ArrowLeft className="size-3" /> Back to orders
      </Link>

      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="font-display text-2xl text-champagne">
            {order.orderNumber}
          </h1>
          <p className="mt-2 text-sm text-soft-grey">
            Created {formatDate(order.createdAt)} · Updated{" "}
            {formatDate(order.updatedAt)}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <StatusBadge status={order.status} />
          <PaymentBadge status={order.paymentStatus} />
        </div>
      </div>

      <div className="grid gap-8 xl:grid-cols-3">
        <div className="space-y-6 xl:col-span-2">
          <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
            <h2 className="mb-4 font-display text-lg text-champagne">
              Customer
            </h2>
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-soft-grey">
                  Name
                </dt>
                <dd className="mt-1 text-champagne">{order.customerName}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-soft-grey">
                  Email
                </dt>
                <dd className="mt-1 text-champagne">{order.customerEmail}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-soft-grey">
                  Phone
                </dt>
                <dd className="mt-1 text-champagne">{order.customerPhone}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-wider text-soft-grey">
                  Payment
                </dt>
                <dd className="mt-1 text-champagne">
                  {order.paymentMethod ?? "—"}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
            <h2 className="mb-4 font-display text-lg text-champagne">
              Products
            </h2>
            <div className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.product.id}
                  className="flex gap-4 rounded-sm border border-white/5 bg-background/50 p-4"
                >
                  <div className="relative size-16 shrink-0 overflow-hidden rounded-sm">
                    <Image
                      src={item.product.images[0]}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-champagne">{item.product.name}</p>
                    <p className="text-xs text-soft-grey">
                      SKU: {item.product.sku} · Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="text-sm text-gold">
                    {formatPrice(item.product.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>
            <dl className="mt-6 space-y-2 border-t border-white/5 pt-4 text-sm">
              <div className="flex justify-between text-soft-grey">
                <dt>Subtotal</dt>
                <dd>{formatPrice(order.subtotal)}</dd>
              </div>
              <div className="flex justify-between text-soft-grey">
                <dt>Tax · Shipping · Discount</dt>
                <dd>
                  {formatPrice(order.tax)} ·{" "}
                  {order.shipping === 0 ? "Free" : formatPrice(order.shipping)} ·
                  -{formatPrice(order.discount)}
                </dd>
              </div>
              <div className="flex justify-between font-medium text-champagne">
                <dt>Total</dt>
                <dd className="text-gold">{formatPrice(order.total)}</dd>
              </div>
            </dl>
          </section>

          <div className="grid gap-6 md:grid-cols-2">
            <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
              <h2 className="mb-4 font-display text-lg text-champagne">
                Shipping Address
              </h2>
              <AddressBlock address={order.shippingAddress} />
            </section>
            <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
              <h2 className="mb-4 font-display text-lg text-champagne">
                Billing Address
              </h2>
              <AddressBlock address={order.billingAddress} />
            </section>
          </div>
        </div>

        <div className="space-y-6">
          <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
            <h2 className="mb-4 font-display text-lg text-champagne">
              Update Status
            </h2>
            <div className="flex flex-wrap gap-2">
              {ORDER_STATUS_FLOW.map((status) => (
                <Button
                  key={status}
                  size="sm"
                  variant={order.status === status ? "default" : "outline"}
                  onClick={() => updateStatus(status)}
                >
                  {ORDER_STATUS_LABELS[status]}
                </Button>
              ))}
            </div>
          </section>

          <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
            <h2 className="mb-4 font-display text-lg text-champagne">
              Shipping & Notes
            </h2>
            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
                  Tracking Number
                </label>
                <Input
                  value={tracking}
                  onChange={(e) => setTracking(e.target.value)}
                  placeholder="AUR-DHL-0000000"
                  className="border-white/10 bg-background/50 font-mono text-champagne"
                />
              </div>
              <div>
                <label className="mb-2 block text-[10px] uppercase tracking-wider text-soft-grey">
                  Internal Notes
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  rows={3}
                  className="w-full rounded-sm border border-white/10 bg-background/50 px-3 py-2 text-sm text-champagne placeholder:text-soft-grey focus:border-gold/40 focus:outline-none"
                  placeholder="Atelier notes..."
                />
              </div>
              <Button onClick={saveDetails} className="w-full">
                Save Changes
              </Button>
            </div>
          </section>

          <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
            <h2 className="mb-4 font-display text-lg text-champagne">
              Timeline
            </h2>
            <OrderTimeline
              events={order.timeline}
              currentStatus={order.status}
            />
          </section>
        </div>
      </div>
    </div>
  );
}

function AddressBlock({
  address,
}: {
  address: (typeof MOCK_ORDERS)[0]["shippingAddress"];
}) {
  return (
    <address className="not-italic text-sm text-soft-grey">
      <p className="text-champagne">{address.fullName}</p>
      <p className="mt-2">{address.line1}</p>
      {address.line2 && <p>{address.line2}</p>}
      <p>
        {address.city}, {address.state} {address.postalCode}
      </p>
      <p>{address.country}</p>
      <p className="mt-2">{address.phone}</p>
    </address>
  );
}
