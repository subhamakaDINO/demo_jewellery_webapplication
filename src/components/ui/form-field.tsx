import { cn } from "@/lib/utils";
import { Label } from "@/components/ui/input";

interface FormFieldProps {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormField({
  label,
  htmlFor,
  error,
  children,
  className,
}: FormFieldProps) {
  return (
    <div className={cn("space-y-1", className)}>
      <Label htmlFor={htmlFor}>{label}</Label>
      {children}
      {error && (
        <p className="text-xs text-red-400/90 tracking-wide">{error}</p>
      )}
    </div>
  );
}

export const selectClassName =
  "flex h-12 w-full appearance-none border border-white/10 bg-charcoal/60 px-4 py-2 text-sm text-champagne focus-visible:outline-none focus-visible:border-gold/50 focus-visible:ring-1 focus-visible:ring-gold/30 transition-colors duration-300";
