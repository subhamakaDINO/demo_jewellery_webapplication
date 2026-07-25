import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { MOCK_ORDERS } from "@/lib/mock-dashboard-data";
import { formatPrice } from "@/lib/utils";
import { DollarSign, Package, TrendingUp } from "lucide-react";

export default function AdminSalesPage() {
  const paidOrders = MOCK_ORDERS.filter((o) => o.paymentStatus === "paid");
  const revenue = paidOrders.reduce((sum, o) => sum + o.total, 0);

  return (
    <div>
      <PageHeader
        title="Sales"
        description="Revenue breakdown and sales performance."
      />

      <div className="mb-10 grid gap-4 sm:grid-cols-3">
        <StatCard variant="panel"
          title="Total Sales"
          value={formatPrice(revenue)}
          icon={DollarSign}
        />
        <StatCard variant="panel"
          title="Paid Orders"
          value={String(paidOrders.length)}
          icon={Package}
        />
        <StatCard variant="panel"
          title="Growth"
          value="+12.4%"
          change="Month over month"
          icon={TrendingUp}
          trend="up"
        />
      </div>

      <div className="rounded-sm border border-dashed border-white/10 bg-charcoal/30 p-12 text-center">
        <p className="text-champagne">Detailed sales reports</p>
        <p className="mt-2 text-sm text-soft-grey">
          Export and filter sales data — coming soon.
        </p>
      </div>
    </div>
  );
}
