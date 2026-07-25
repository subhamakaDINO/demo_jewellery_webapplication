import Link from "next/link";
import {
  Calendar,
  DollarSign,
  Package,
  TrendingUp,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { MOCK_APPOINTMENTS, MOCK_ORDERS } from "@/lib/mock-dashboard-data";
import { formatPrice } from "@/lib/utils";

export default function AdminDashboardPage() {
  const totalRevenue = MOCK_ORDERS.reduce((sum, o) => sum + o.total, 0);
  const pendingAppointments = MOCK_APPOINTMENTS.filter(
    (a) => a.status === "pending"
  ).length;

  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Aurelia atelier overview — revenue, orders, and client activity."
      />

      <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          variant="panel"
          title="Revenue"
          value={formatPrice(totalRevenue)}
          change="+12.4% vs last month"
          icon={DollarSign}
          trend="up"
        />
        <StatCard
          variant="panel"
          title="Orders"
          value={String(MOCK_ORDERS.length)}
          change="3 active in production"
          icon={Package}
          trend="neutral"
        />
        <StatCard
          variant="panel"
          title="Customers"
          value="4"
          change="+2 this month"
          icon={Users}
          trend="up"
        />
        <StatCard
          variant="panel"
          title="Appointments"
          value={String(MOCK_APPOINTMENTS.length)}
          change={`${pendingAppointments} pending confirmation`}
          icon={Calendar}
          trend="neutral"
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg text-champagne">Recent Orders</h2>
            <Link
              href="/admin/orders"
              className="text-xs uppercase tracking-wider text-gold hover:text-gold-accent"
            >
              View all
            </Link>
          </div>
          <div className="overflow-hidden rounded-sm border border-white/5">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-white/5 bg-charcoal/60">
                <tr>
                  <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                    Order
                  </th>
                  <th className="hidden px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey md:table-cell">
                    Customer
                  </th>
                  <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                    Status
                  </th>
                  <th className="px-4 py-3 text-right text-[10px] uppercase tracking-wider text-soft-grey">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {MOCK_ORDERS.slice(0, 5).map((order) => (
                  <tr
                    key={order.id}
                    className="transition-colors hover:bg-charcoal/30"
                  >
                    <td className="px-4 py-3">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="text-gold hover:text-gold-accent"
                      >
                        {order.orderNumber}
                      </Link>
                      <p className="text-xs text-soft-grey md:hidden">
                        {order.customerName}
                      </p>
                    </td>
                    <td className="hidden px-4 py-3 text-soft-grey md:table-cell">
                      {order.customerName}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-4 py-3 text-right text-champagne">
                      {formatPrice(order.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="size-4 text-gold" />
            <h2 className="font-display text-lg text-champagne">Sales Chart</h2>
          </div>
          <div className="flex h-64 flex-col items-center justify-center rounded-sm border border-dashed border-white/10 bg-charcoal/30 p-6">
            <div className="flex h-32 w-full items-end justify-around gap-2 px-4">
              {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                <div
                  key={i}
                  className="w-full max-w-8 rounded-t-sm bg-gradient-to-t from-gold/20 to-gold/60"
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <p className="mt-4 text-center text-xs text-soft-grey">
              Revenue trend — last 7 days
              <br />
              <span className="text-[10px] uppercase tracking-wider">
                Chart placeholder
              </span>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
