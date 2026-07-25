import {
  BarChart3,
  DollarSign,
  ShoppingBag,
  Users,
} from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { MOCK_ORDERS } from "@/lib/mock-dashboard-data";
import { formatPrice } from "@/lib/utils";

export default function AdminAnalyticsPage() {
  const totalRevenue = MOCK_ORDERS.reduce((sum, o) => sum + o.total, 0);
  const avgOrderValue = totalRevenue / MOCK_ORDERS.length;

  return (
    <div>
      <PageHeader
        title="Analytics"
        description="Performance metrics and business intelligence."
      />

      <div className="mb-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard variant="panel"
          title="Total Revenue"
          value={formatPrice(totalRevenue)}
          change="+12.4% MoM"
          icon={DollarSign}
          trend="up"
        />
        <StatCard variant="panel"
          title="Avg Order Value"
          value={formatPrice(avgOrderValue)}
          change="+5.2% MoM"
          icon={ShoppingBag}
          trend="up"
        />
        <StatCard variant="panel"
          title="Conversion Rate"
          value="3.8%"
          change="+0.4% MoM"
          icon={BarChart3}
          trend="up"
        />
        <StatCard variant="panel"
          title="Repeat Customers"
          value="68%"
          change="+2.1% MoM"
          icon={Users}
          trend="up"
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
          <h2 className="mb-6 font-display text-lg text-champagne">
            Revenue by Category
          </h2>
          <div className="space-y-4">
            {[
              { label: "Rings", pct: 42 },
              { label: "Necklaces", pct: 28 },
              { label: "Bracelets", pct: 18 },
              { label: "Earrings", pct: 12 },
            ].map((cat) => (
              <div key={cat.label}>
                <div className="mb-1 flex justify-between text-sm">
                  <span className="text-soft-grey">{cat.label}</span>
                  <span className="text-champagne">{cat.pct}%</span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-background">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold/40 to-gold"
                    style={{ width: `${cat.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-sm border border-white/5 bg-charcoal/40 p-6">
          <h2 className="mb-6 font-display text-lg text-champagne">
            Top Products
          </h2>
          <div className="space-y-4">
            {MOCK_ORDERS.flatMap((o) => o.items)
              .slice(0, 5)
              .map((item, i) => (
                <div
                  key={`${item.product.id}-${i}`}
                  className="flex items-center justify-between border-b border-white/5 pb-3 last:border-0"
                >
                  <span className="text-sm text-champagne">
                    {item.product.name}
                  </span>
                  <span className="text-sm text-gold">
                    {formatPrice(item.product.price)}
                  </span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
