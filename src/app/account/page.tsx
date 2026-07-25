import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import {
  MOCK_APPOINTMENTS,
  MOCK_CUSTOMER,
  MOCK_ORDERS,
} from "@/lib/mock-dashboard-data";
import { formatDate, formatPrice } from "@/lib/utils";

export default function AccountOverviewPage() {
  const customerOrders = MOCK_ORDERS.filter(
    (o) => o.customerId === MOCK_CUSTOMER.id
  );
  const upcomingAppointments = MOCK_APPOINTMENTS.filter(
    (a) => a.status === "confirmed" || a.status === "pending"
  );
  const activeOrders = customerOrders.filter(
    (o) => !["delivered", "cancelled", "returned"].includes(o.status)
  );
  const lifetime = customerOrders.reduce((sum, o) => sum + o.total, 0);
  const featured = customerOrders[0];

  return (
    <div>
      <PageHeader
        eyebrow="Welcome back"
        title={MOCK_CUSTOMER.fullName.split(" ")[0]}
        description="Your private atelier space — pieces in progress, consultations, and the jewellery that marks your moments."
        action={
          <Link
            href="/appointment"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-gold transition-colors hover:text-champagne"
          >
            Book consultation <ArrowUpRight className="size-3.5" />
          </Link>
        }
      />

      {/* Featured piece in progress — product-forward, not a KPI card */}
      {featured && (
        <Link
          href={`/account/orders/${featured.id}`}
          className="group mb-16 grid overflow-hidden border-y border-white/[0.06] md:grid-cols-[1.1fr_1fr]"
        >
          <div className="relative aspect-[4/3] bg-charcoal md:aspect-auto md:min-h-[320px]">
            <Image
              src={featured.items[0].product.images[0]}
              alt={featured.items[0].product.name}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              sizes="(max-width:768px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-background/40" />
          </div>
          <div className="flex flex-col justify-center px-6 py-10 md:px-12">
            <p className="text-[10px] uppercase tracking-[0.3em] text-gold">
              Currently with the atelier
            </p>
            <h2 className="mt-4 font-canela text-3xl text-champagne md:text-4xl">
              {featured.items[0].product.name}
            </h2>
            <p className="mt-3 text-sm text-soft-grey">
              {featured.orderNumber} · {formatDate(featured.createdAt)}
            </p>
            <div className="mt-6">
              <StatusBadge status={featured.status} />
            </div>
            <p className="mt-8 text-[11px] uppercase tracking-[0.25em] text-champagne/60 transition-colors group-hover:text-gold">
              View journey →
            </p>
          </div>
        </Link>
      )}

      {/* Metrics as typography, not cards */}
      <div className="mb-16 grid grid-cols-2 gap-8 border-b border-white/[0.06] pb-12 md:grid-cols-4 md:gap-6">
        <StatCard title="Pieces ordered" value={String(customerOrders.length)} />
        <StatCard
          title="In progress"
          value={String(activeOrders.length)}
          change="Crafting or in transit"
        />
        <StatCard
          title="Consultations"
          value={String(upcomingAppointments.length)}
        />
        <StatCard title="Lifetime with Aurelia" value={formatPrice(lifetime)} />
      </div>

      <div className="grid gap-16 lg:grid-cols-2">
        {/* Recent orders */}
        <section>
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="font-canela text-2xl text-champagne">Recent orders</h2>
            <Link
              href="/account/orders"
              className="text-[10px] uppercase tracking-[0.25em] text-soft-grey hover:text-gold"
            >
              View all
            </Link>
          </div>
          <ul className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
            {customerOrders.slice(0, 3).map((order) => (
              <li key={order.id}>
                <Link
                  href={`/account/orders/${order.id}`}
                  className="group flex items-center gap-5 py-5 transition-colors"
                >
                  <div className="relative size-16 shrink-0 overflow-hidden bg-charcoal sm:size-20">
                    <Image
                      src={order.items[0].product.images[0]}
                      alt={order.items[0].product.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="80px"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-display text-base text-champagne group-hover:text-gold">
                      {order.items[0].product.name}
                    </p>
                    <p className="mt-1 text-xs text-soft-grey">
                      {order.orderNumber} · {formatDate(order.createdAt)}
                    </p>
                    <div className="mt-2">
                      <StatusBadge status={order.status} />
                    </div>
                  </div>
                  <p className="shrink-0 text-sm text-champagne/80">
                    {formatPrice(order.total)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Appointments */}
        <section>
          <div className="mb-8 flex items-baseline justify-between">
            <h2 className="font-canela text-2xl text-champagne">
              Appointments
            </h2>
            <Link
              href="/account/appointments"
              className="text-[10px] uppercase tracking-[0.25em] text-soft-grey hover:text-gold"
            >
              View all
            </Link>
          </div>
          {upcomingAppointments.length === 0 ? (
            <p className="border-t border-white/[0.06] py-8 text-sm text-soft-grey">
              No upcoming consultations.{" "}
              <Link href="/appointment" className="text-gold hover:underline">
                Reserve a private visit
              </Link>
            </p>
          ) : (
            <ul className="divide-y divide-white/[0.06] border-t border-white/[0.06]">
              {upcomingAppointments.map((apt) => (
                <li key={apt.id} className="py-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-display text-lg capitalize text-champagne">
                        {apt.type.replace(/_/g, " ")}
                      </p>
                      <p className="mt-2 text-sm text-soft-grey">
                        {formatDate(apt.date)} · {apt.time}
                      </p>
                      {apt.notes && (
                        <p className="mt-3 max-w-sm text-sm leading-relaxed text-soft-grey/80">
                          {apt.notes}
                        </p>
                      )}
                    </div>
                    <span className="text-[10px] uppercase tracking-[0.22em] text-gold">
                      {apt.status}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
