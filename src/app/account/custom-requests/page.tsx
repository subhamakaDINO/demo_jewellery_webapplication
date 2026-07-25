import Link from "next/link";
import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { MOCK_CUSTOM_REQUESTS } from "@/lib/mock-dashboard-data";
import { formatDate } from "@/lib/utils";

const statusColors: Record<string, string> = {
  new: "border-blue-500/30 bg-blue-500/10 text-blue-300",
  reviewing: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  quoted: "border-gold/30 bg-gold/10 text-gold",
  accepted: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  in_progress: "border-purple-500/30 bg-purple-500/10 text-purple-300",
  completed: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  declined: "border-red-500/30 bg-red-500/10 text-red-300",
};

export default function AccountCustomRequestsPage() {
  return (
    <div>
      <PageHeader
        title="Custom Requests"
        description="Your bespoke jewellery commissions and design inquiries."
        action={
          <Button asChild size="sm">
            <Link href="/custom">New Request</Link>
          </Button>
        }
      />

      <div className="space-y-4">
        {MOCK_CUSTOM_REQUESTS.map((req) => (
          <div
            key={req.id}
            className="rounded-sm border border-white/5 bg-charcoal/40 p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="font-display text-lg text-champagne">
                  {req.occasion} — {req.metal} & {req.stone}
                </p>
                <p className="mt-2 text-sm text-soft-grey">
                  Budget: {req.budget} · Submitted {formatDate(req.createdAt)}
                </p>
                <p className="mt-3 text-sm text-soft-grey">{req.description}</p>
              </div>
              <span
                className={`shrink-0 self-start rounded-sm border px-3 py-1 text-[10px] uppercase tracking-wider ${statusColors[req.status]}`}
              >
                {req.status.replace("_", " ")}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
