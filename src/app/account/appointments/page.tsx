import Link from "next/link";
import { PageHeader } from "@/components/dashboard/page-header";
import { MOCK_APPOINTMENTS } from "@/lib/mock-dashboard-data";
import { formatDate } from "@/lib/utils";

export default function AccountAppointmentsPage() {
  const appointments = MOCK_APPOINTMENTS;

  return (
    <div>
      <PageHeader
        eyebrow="Atelier diary"
        title="Appointments"
        description="Private consultations and store visits reserved for you."
        action={
          <Link
            href="/appointment"
            className="btn-gold inline-flex h-11 items-center px-6 text-[10px] tracking-[0.22em] uppercase text-background"
          >
            Book consultation
          </Link>
        }
      />

      <ul className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
        {appointments.map((apt) => (
          <li
            key={apt.id}
            className="flex flex-col gap-4 py-8 sm:flex-row sm:items-start sm:justify-between"
          >
            <div>
              <p className="font-canela text-2xl capitalize text-champagne">
                {apt.type.replace(/_/g, " ")}
              </p>
              <p className="mt-3 text-sm text-soft-grey">
                {formatDate(apt.date)} · {apt.time}
              </p>
              {apt.notes && (
                <p className="mt-4 max-w-md text-sm leading-relaxed text-soft-grey/80">
                  {apt.notes}
                </p>
              )}
            </div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-gold">
              {apt.status}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
