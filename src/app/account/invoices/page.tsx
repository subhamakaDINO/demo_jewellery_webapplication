import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { MOCK_CUSTOMER, MOCK_ORDERS } from "@/lib/mock-dashboard-data";
import { formatDate, formatPrice } from "@/lib/utils";

export default function AccountInvoicesPage() {
  const invoices = MOCK_ORDERS.filter(
    (o) => o.customerId === MOCK_CUSTOMER.id && o.paymentStatus === "paid"
  );

  return (
    <div>
      <PageHeader
        title="Invoices"
        description="Download invoices for your completed purchases."
      />

      <div className="space-y-3">
        {invoices.map((order) => (
          <div
            key={order.id}
            className="flex items-center justify-between rounded-sm border border-white/5 bg-charcoal/40 p-4"
          >
            <div className="flex items-center gap-4">
              <div className="flex size-10 items-center justify-center rounded-sm border border-gold/20 bg-gold/10">
                <FileText className="size-4 text-gold" />
              </div>
              <div>
                <Link
                  href={`/account/orders/${order.id}`}
                  className="text-sm text-champagne hover:text-gold"
                >
                  Invoice — {order.orderNumber}
                </Link>
                <p className="text-xs text-soft-grey">
                  {formatDate(order.createdAt)} · {formatPrice(order.total)}
                </p>
              </div>
            </div>
            <Button variant="outline" size="sm">
              <Download className="size-4" /> PDF
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
