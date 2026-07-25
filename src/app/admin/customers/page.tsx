import { PageHeader } from "@/components/dashboard/page-header";
import { MOCK_CUSTOMERS, MOCK_ORDERS } from "@/lib/mock-dashboard-data";
import { formatPrice } from "@/lib/utils";

export default function AdminCustomersPage() {
  const customersWithStats = MOCK_CUSTOMERS.map((customer) => {
    const orders = MOCK_ORDERS.filter((o) => o.customerId === customer.id);
    const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);
    return { ...customer, orderCount: orders.length, totalSpent };
  });

  return (
    <div>
      <PageHeader
        title="Customers"
        description="Client profiles, order history, and lifetime value."
      />

      <div className="overflow-hidden rounded-sm border border-white/5">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/5 bg-charcoal/60">
            <tr>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Name
              </th>
              <th className="hidden px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey md:table-cell">
                Email
              </th>
              <th className="hidden px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey lg:table-cell">
                Phone
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Orders
              </th>
              <th className="px-4 py-3 text-right text-[10px] uppercase tracking-wider text-soft-grey">
                Lifetime Value
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {customersWithStats.map((customer) => (
              <tr
                key={customer.id}
                className="transition-colors hover:bg-charcoal/30"
              >
                <td className="px-4 py-3 text-champagne">{customer.fullName}</td>
                <td className="hidden px-4 py-3 text-soft-grey md:table-cell">
                  {customer.email}
                </td>
                <td className="hidden px-4 py-3 text-soft-grey lg:table-cell">
                  {customer.phone ?? "—"}
                </td>
                <td className="px-4 py-3 text-soft-grey">{customer.orderCount}</td>
                <td className="px-4 py-3 text-right text-gold">
                  {formatPrice(customer.totalSpent)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
