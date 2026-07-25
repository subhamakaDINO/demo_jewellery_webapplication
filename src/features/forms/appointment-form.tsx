"use client";

import { useMemo } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { format, addDays, startOfDay } from "date-fns";
import { Calendar, Video, MapPin } from "lucide-react";
import { appointmentSchema, type AppointmentInput } from "@/lib/validations";
import { STORES, CONSULTANTS, BRAND } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { FormField, selectClassName } from "@/components/ui/form-field";
import { cn } from "@/lib/utils";

const TIME_SLOTS = [
  "11:00", "11:30", "12:00", "12:30", "14:00", "14:30",
  "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30",
];

export function AppointmentForm() {
  const today = useMemo(() => format(startOfDay(new Date()), "yyyy-MM-dd"), []);
  const maxDate = useMemo(() => format(addDays(new Date(), 60), "yyyy-MM-dd"), []);

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AppointmentInput>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: { type: "store_visit" },
  });

  const storeId = watch("storeId");
  const selectedType = watch("type");
  const selectedDate = watch("date");
  const selectedTime = watch("time");

  const filteredConsultants = CONSULTANTS.filter((c) => c.storeId === storeId);

  const onSubmit = async (data: AppointmentInput) => {
    await new Promise((r) => setTimeout(r, 900));
    const store = STORES.find((s) => s.id === data.storeId);
    toast.success("Appointment confirmed", {
      description: `${data.type === "store_visit" ? "In-store" : "Video"} consultation at ${store?.city ?? "Aurelia"} · ${data.date} at ${data.time}`,
    });
    reset({ type: "store_visit" });
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
      <div className="grid gap-6 md:grid-cols-3">
        <FormField label="Full Name" htmlFor="customerName" error={errors.customerName?.message}>
          <Input id="customerName" placeholder="Your name" {...register("customerName")} />
        </FormField>
        <FormField label="Email" htmlFor="customerEmail" error={errors.customerEmail?.message}>
          <Input
            id="customerEmail"
            type="email"
            placeholder="you@example.com"
            {...register("customerEmail")}
          />
        </FormField>
        <FormField label="Phone" htmlFor="customerPhone" error={errors.customerPhone?.message}>
          <Input id="customerPhone" type="tel" placeholder="+91" {...register("customerPhone")} />
        </FormField>
      </div>

      <div>
        <p className="mb-4 text-xs tracking-[0.2em] uppercase text-soft-grey">
          Consultation Type
        </p>
        <Controller
          name="type"
          control={control}
          render={({ field }) => (
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { value: "store_visit" as const, label: "In-Store Visit", icon: MapPin },
                { value: "video_consultation" as const, label: "Video Consultation", icon: Video },
              ].map(({ value, label, icon: Icon }) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => field.onChange(value)}
                  className={cn(
                    "flex items-center gap-4 border p-5 text-left transition-all duration-300",
                    field.value === value
                      ? "border-gold/50 bg-gold/10 text-champagne"
                      : "border-white/10 bg-charcoal/40 text-soft-grey hover:border-gold/25"
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0 text-gold" strokeWidth={1.25} />
                  <span className="text-sm tracking-wide">{label}</span>
                </button>
              ))}
            </div>
          )}
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <FormField label="Maison Location" htmlFor="storeId" error={errors.storeId?.message}>
          <select id="storeId" className={selectClassName} {...register("storeId")}>
            <option value="">Select a maison</option>
            {STORES.map((store) => (
              <option key={store.id} value={store.id}>
                {store.name} — {store.city}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label="Preferred Consultant" htmlFor="consultantId">
          <select
            id="consultantId"
            className={selectClassName}
            disabled={!storeId}
            {...register("consultantId")}
          >
            <option value="">No preference</option>
            {filteredConsultants.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} — {c.title}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <div>
        <div className="mb-6 flex items-center gap-3">
          <Calendar className="h-5 w-5 text-gold" strokeWidth={1.25} />
          <p className="text-xs tracking-[0.2em] uppercase text-soft-grey">
            Select Date & Time
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <FormField label="Date" htmlFor="date" error={errors.date?.message}>
            <Input
              id="date"
              type="date"
              min={today}
              max={maxDate}
              className="[color-scheme:dark]"
              {...register("date")}
            />
          </FormField>

          <div>
            <p className="mb-3 text-xs tracking-[0.2em] uppercase text-soft-grey">
              Available Slots
            </p>
            {!selectedDate ? (
              <p className="text-sm text-soft-grey/70">Choose a date to view available times.</p>
            ) : (
              <Controller
                name="time"
                control={control}
                render={({ field }) => (
                  <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => field.onChange(slot)}
                        className={cn(
                          "h-11 border text-xs tracking-wider transition-all duration-300",
                          field.value === slot
                            ? "border-gold bg-gold/15 text-gold"
                            : "border-white/10 text-soft-grey hover:border-gold/30 hover:text-champagne"
                        )}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                )}
              />
            )}
            {errors.time && (
              <p className="mt-2 text-xs text-red-400/90">{errors.time.message}</p>
            )}
          </div>
        </div>
      </div>

      <FormField label="Special Requests" htmlFor="notes">
        <Textarea
          id="notes"
          placeholder="Share preferences — pieces of interest, occasion, or accessibility needs..."
          className="min-h-[120px]"
          {...register("notes")}
        />
      </FormField>

      {(selectedDate && selectedTime) && (
        <div className="glass border border-gold/20 p-6">
          <p className="text-[11px] tracking-[0.35em] uppercase text-gold">Summary</p>
          <p className="mt-3 font-canela text-xl text-champagne">
            {selectedType === "store_visit" ? "In-Store" : "Video"} Consultation
          </p>
          <p className="mt-2 text-sm text-soft-grey">
            {format(new Date(selectedDate + "T12:00:00"), "EEEE, MMMM d, yyyy")} at {selectedTime}
          </p>
          <p className="mt-1 text-xs text-soft-grey/70">
            Confirmation will be sent to your email by {BRAND.name} Concierge.
          </p>
        </div>
      )}

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full md:w-auto">
        {isSubmitting ? "Confirming..." : "Confirm Appointment"}
      </Button>
    </form>
  );
}
