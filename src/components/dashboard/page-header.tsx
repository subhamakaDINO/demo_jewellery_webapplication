import { cn } from "@/lib/utils";

interface PageHeaderProps {
  title: string;
  description?: string;
  eyebrow?: string;
  action?: React.ReactNode;
  className?: string;
}

export function PageHeader({
  title,
  description,
  eyebrow,
  action,
  className,
}: PageHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 flex flex-col gap-6 border-b border-white/[0.06] pb-10 sm:flex-row sm:items-end sm:justify-between",
        className
      )}
    >
      <div>
        {eyebrow && (
          <p className="mb-3 text-[10px] uppercase tracking-[0.35em] text-gold">
            {eyebrow}
          </p>
        )}
        <h1 className="font-canela text-3xl tracking-wide text-champagne md:text-4xl lg:text-[2.75rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-soft-grey">
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
