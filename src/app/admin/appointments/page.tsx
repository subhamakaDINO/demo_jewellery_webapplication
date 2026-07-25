import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { MOCK_APPOINTMENTS } from "@/lib/mock-dashboard-data";
import { formatDate } from "@/lib/utils";

export default function AdminAppointmentsPage() {
  return (
    <div>
      <PageHeader
        title="Appointments"
        description="Manage store visits and video consultations."
      />

      <div className="overflow-hidden rounded-sm border border-white/5">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/5 bg-charcoal/60">
            <tr>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Customer
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Type
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Date & Time
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Status
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {MOCK_APPOINTMENTS.map((apt) => (
              <tr
                key={apt.id}
                className="transition-colors hover:bg-charcoal/30"
              >
                <td className="px-4 py-3">
                  <p className="text-champagne">{apt.customerName}</p>
                  <p className="text-xs text-soft-grey">{apt.customerEmail}</p>
                </td>
                <td className="px-4 py-3 capitalize text-soft-grey">
                  {apt.type.replace("_", " ")}
                </td>
                <td className="px-4 py-3 text-soft-grey">
                  {formatDate(apt.date)} · {apt.time}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-sm border border-gold/30 bg-gold/10 px-2 py-0.5 text-[10px] uppercase tracking-wider text-gold">
                    {apt.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      Confirm
                    </Button>
                    <Button variant="ghost" size="sm">
                      Cancel
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
