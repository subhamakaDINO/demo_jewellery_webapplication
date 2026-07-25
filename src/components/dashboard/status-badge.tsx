import type { OrderStatus, PaymentStatus } from "@/types";
import { ORDER_STATUS_LABELS } from "@/lib/mock-dashboard-data";
import { cn } from "@/lib/utils";

/** Quiet status labels — gold / champagne / soft grey only. No SaaS rainbow pills. */
const statusTone: Record<OrderStatus, string> = {
  pending: "text-soft-grey",
  confirmed: "text-champagne",
  crafting: "text-gold",
  quality_check: "text-gold",
  packed: "text-champagne",
  shipped: "text-gold",
  delivered: "text-champagne",
  cancelled: "text-soft-grey",
  returned: "text-soft-grey",
};

interface StatusBadgeProps {
  status: OrderStatus;
  className?: string;
}

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em]",
        statusTone[status],
        className
      )}
    >
      <span
        className={cn(
          "h-1 w-1 rounded-full",
          status === "shipped" || status === "crafting" || status === "quality_check"
            ? "bg-gold"
            : status === "delivered" || status === "confirmed"
              ? "bg-champagne/70"
              : "bg-soft-grey/60"
        )}
        aria-hidden
      />
      {ORDER_STATUS_LABELS[status]}
    </span>
  );
}

interface PaymentBadgeProps {
  status: PaymentStatus;
  className?: string;
}

export function PaymentBadge({ status, className }: PaymentBadgeProps) {
  return (
    <span
      className={cn(
        "text-[10px] uppercase tracking-[0.22em]",
        status === "paid" ? "text-gold" : "text-soft-grey",
        className
      )}
    >
      {status}
    </span>
  );
}
