"use client";

import { useState } from "react";
import { Search, Truck } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { OrderTimeline } from "@/components/dashboard/order-timeline";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MOCK_ORDERS } from "@/lib/mock-dashboard-data";
import { formatDate, formatPrice } from "@/lib/utils";

export default function AccountTrackPage() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<(typeof MOCK_ORDERS)[0] | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
    const found = MOCK_ORDERS.find(
      (o) =>
        o.orderNumber.toLowerCase() === query.toLowerCase() ||
        o.trackingNumber?.toLowerCase() === query.toLowerCase()
    );
    setResult(found ?? null);
  };

  return (
    <div>
      <PageHeader
        title="Track Orders"
        description="Enter your order number or tracking ID to see real-time status."
      />

      <form
        onSubmit={handleSearch}
        className="mb-8 flex max-w-lg flex-col gap-3 sm:flex-row"
      >
        <Input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Order # or tracking number"
          className="flex-1 border-white/10 bg-charcoal/60 text-champagne"
        />
        <Button type="submit">
          <Search className="size-4" /> Track
        </Button>
      </form>

      {searched && !result && (
        <div className="rounded-sm border border-white/5 bg-charcoal/40 p-8 text-center">
          <Truck className="mx-auto size-10 text-soft-grey/50" />
          <p className="mt-4 text-champagne">No shipment found</p>
          <p className="mt-2 text-sm text-soft-grey">
            Please check your order or tracking number and try again.
          </p>
        </div>
      )}

      {result && (
        <div className="grid gap-8 lg:grid-cols-2">
          <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <p className="font-display text-lg text-champagne">
                  {result.orderNumber}
                </p>
                <p className="mt-1 text-sm text-soft-grey">
                  {formatDate(result.createdAt)}
                </p>
              </div>
              <StatusBadge status={result.status} />
            </div>
            {result.trackingNumber && (
              <div className="mb-6 rounded-sm border border-gold/20 bg-gold/5 p-4">
                <p className="text-[10px] uppercase tracking-wider text-soft-grey">
                  Tracking Number
                </p>
                <p className="mt-1 font-mono text-gold">{result.trackingNumber}</p>
              </div>
            )}
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-soft-grey">Items</dt>
                <dd className="text-champagne">{result.items.length}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-soft-grey">Total</dt>
                <dd className="text-gold">{formatPrice(result.total)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-soft-grey">Destination</dt>
                <dd className="text-champagne">
                  {result.shippingAddress.city},{" "}
                  {result.shippingAddress.country}
                </dd>
              </div>
            </dl>
          </section>

          <section className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
            <h2 className="mb-6 font-display text-lg text-champagne">
              Shipment Timeline
            </h2>
            <OrderTimeline
              events={result.timeline}
              currentStatus={result.status}
            />
          </section>
        </div>
      )}

      {!searched && (
        <p className="text-sm text-soft-grey">
          Try: <code className="text-gold">AM-MF8K2A-X7P3</code> or{" "}
          <code className="text-gold">AUR-DHL-8847291</code>
        </p>
      )}
    </div>
  );
}
