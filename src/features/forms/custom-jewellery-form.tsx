"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Upload, ImagePlus } from "lucide-react";
import {
  customJewellerySchema,
  type CustomJewelleryInput,
} from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { FormField, selectClassName } from "@/components/ui/form-field";

const METALS = ["18K Yellow Gold", "18K White Gold", "18K Rose Gold", "Platinum", "22K Gold"];
const STONES = ["Natural Diamond", "Lab Diamond", "Ruby", "Emerald", "Sapphire", "Pearl", "No Stone"];
const BUDGETS = ["Under ₹2L", "₹2L – ₹5L", "₹5L – ₹10L", "₹10L – ₹25L", "Above ₹25L"];
const OCCASIONS = ["Engagement", "Wedding", "Anniversary", "Birthday", "Self-Purchase", "Other"];

export function CustomJewelleryForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<CustomJewelleryInput>({
    resolver: zodResolver(customJewellerySchema),
    defaultValues: { appointmentRequested: false },
  });

  const onSubmit = async (data: CustomJewelleryInput) => {
    await fetch("/api/custom", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    toast.success("Commission request received", {
      description: `Thank you, ${data.name}. Our design atelier will contact you within 48 hours.`,
    });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
      <div className="grid gap-6 md:grid-cols-2">
        <FormField label="Full Name" htmlFor="name" error={errors.name?.message}>
          <Input id="name" placeholder="Your name" {...register("name")} />
        </FormField>
        <FormField label="Phone" htmlFor="phone" error={errors.phone?.message}>
          <Input id="phone" type="tel" placeholder="+91" {...register("phone")} />
        </FormField>
      </div>

      <FormField label="Email" htmlFor="email" error={errors.email?.message}>
        <Input id="email" type="email" placeholder="you@example.com" {...register("email")} />
      </FormField>

      <div className="grid gap-6 md:grid-cols-2">
        <FormField label="Budget Range" htmlFor="budget" error={errors.budget?.message}>
          <select id="budget" className={selectClassName} {...register("budget")}>
            <option value="">Select budget</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Occasion" htmlFor="occasion" error={errors.occasion?.message}>
          <select id="occasion" className={selectClassName} {...register("occasion")}>
            <option value="">Select occasion</option>
            {OCCASIONS.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <FormField label="Preferred Metal" htmlFor="metal" error={errors.metal?.message}>
          <select id="metal" className={selectClassName} {...register("metal")}>
            <option value="">Select metal</option>
            {METALS.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Stone Preference" htmlFor="stone" error={errors.stone?.message}>
          <select id="stone" className={selectClassName} {...register("stone")}>
            <option value="">Select stone</option>
            {STONES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </FormField>
      </div>

      <FormField
        label="Design Vision"
        htmlFor="description"
        error={errors.description?.message}
      >
        <Textarea
          id="description"
          placeholder="Describe your dream piece — inspiration, dimensions, engraving, or heritage references..."
          className="min-h-[180px]"
          {...register("description")}
        />
      </FormField>

      <div className="glass border border-dashed border-gold/25 p-8 text-center">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center border border-gold/20 bg-gold/5">
          <ImagePlus className="h-6 w-6 text-gold" strokeWidth={1.25} />
        </div>
        <p className="text-sm text-champagne">Reference Images</p>
        <p className="mt-2 text-xs text-soft-grey">
          Upload sketches, mood boards, or inspiration photos (coming soon)
        </p>
        <Button type="button" variant="outline" size="sm" className="mt-5" disabled>
          <Upload className="mr-2 h-4 w-4" />
          Choose Files
        </Button>
      </div>

      <label className="flex cursor-pointer items-start gap-3 border border-white/5 bg-charcoal/40 p-5 transition-colors hover:border-gold/20">
        <input
          type="checkbox"
          className="mt-0.5 h-4 w-4 accent-gold"
          {...register("appointmentRequested")}
        />
        <span className="text-sm leading-relaxed text-soft-grey">
          I would like to schedule a private atelier appointment to discuss this
          commission in person.
        </span>
      </label>

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full md:w-auto">
        {isSubmitting ? "Submitting..." : "Begin Your Commission"}
      </Button>
    </form>
  );
}
