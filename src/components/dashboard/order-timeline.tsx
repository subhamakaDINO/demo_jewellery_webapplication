import { Check, Circle } from "lucide-react";
import type { OrderStatus } from "@/types";
import {
  ORDER_STATUS_FLOW,
  ORDER_STATUS_LABELS,
} from "@/lib/mock-dashboard-data";
import { formatDate } from "@/lib/utils";
import { cn } from "@/lib/utils";

interface TimelineEvent {
  status: OrderStatus;
  note?: string;
  timestamp: string;
}

interface OrderTimelineProps {
  events: TimelineEvent[];
  currentStatus: OrderStatus;
}

export function OrderTimeline({ events, currentStatus }: OrderTimelineProps) {
  const currentIdx = ORDER_STATUS_FLOW.indexOf(currentStatus);
  const isCancelled =
    currentStatus === "cancelled" || currentStatus === "returned";

  if (isCancelled) {
    return (
      <div className="space-y-4">
        {events.map((event, i) => (
          <TimelineStep
            key={`${event.status}-${i}`}
            label={ORDER_STATUS_LABELS[event.status]}
            note={event.note}
            date={formatDate(event.timestamp)}
            state="completed"
            isLast={i === events.length - 1}
          />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {ORDER_STATUS_FLOW.map((status, i) => {
        const event = events.find((e) => e.status === status);
        const state =
          i < currentIdx
            ? "completed"
            : i === currentIdx
              ? "current"
              : "upcoming";

        return (
          <TimelineStep
            key={status}
            label={ORDER_STATUS_LABELS[status]}
            note={event?.note}
            date={event ? formatDate(event.timestamp) : undefined}
            state={state}
            isLast={i === ORDER_STATUS_FLOW.length - 1}
          />
        );
      })}
    </div>
  );
}

function TimelineStep({
  label,
  note,
  date,
  state,
  isLast,
}: {
  label: string;
  note?: string;
  date?: string;
  state: "completed" | "current" | "upcoming";
  isLast: boolean;
}) {
  return (
    <div className="flex gap-4">
      <div className="flex flex-col items-center">
        <div
          className={cn(
            "flex size-8 items-center justify-center rounded-full border",
            state === "completed" && "border-gold bg-gold/20 text-gold",
            state === "current" && "border-gold bg-gold text-background",
            state === "upcoming" && "border-white/10 bg-charcoal text-soft-grey"
          )}
        >
          {state === "completed" ? (
            <Check className="size-3.5" />
          ) : (
            <Circle className="size-2 fill-current" />
          )}
        </div>
        {!isLast && (
          <div
            className={cn(
              "my-1 w-px flex-1 min-h-8",
              state === "completed" ? "bg-gold/40" : "bg-white/10"
            )}
          />
        )}
      </div>
      <div className={cn("pb-8", isLast && "pb-0")}>
        <p
          className={cn(
            "text-sm font-medium",
            state === "upcoming" ? "text-soft-grey" : "text-champagne"
          )}
        >
          {label}
        </p>
        {note && <p className="mt-0.5 text-xs text-soft-grey">{note}</p>}
        {date && (
          <p className="mt-1 text-[10px] uppercase tracking-wider text-soft-grey/70">
            {date}
          </p>
        )}
      </div>
    </div>
  );
}
