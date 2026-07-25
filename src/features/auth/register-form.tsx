"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { registerSchema, type RegisterInput } from "@/lib/validations";
import { isSupabaseConfigured } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/ui/form-field";

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    if (isSupabaseConfigured) {
      // Ready for: await getSupabase().auth.signUp({ email: data.email, password: data.password, options: { data: { name: data.name, phone: data.phone } } })
    }
    await new Promise((r) => setTimeout(r, 800));
    toast.success("Account created", {
      description: `Welcome, ${data.name}. Check ${data.email} to verify your account.`,
    });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <FormField label="Full Name" htmlFor="name" error={errors.name?.message}>
        <Input id="name" autoComplete="name" placeholder="Your name" {...register("name")} />
      </FormField>

      <FormField label="Email" htmlFor="email" error={errors.email?.message}>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          {...register("email")}
        />
      </FormField>

      <FormField label="Phone" htmlFor="phone" error={errors.phone?.message}>
        <Input
          id="phone"
          type="tel"
          autoComplete="tel"
          placeholder="+91 (optional)"
          {...register("phone")}
        />
      </FormField>

      <FormField label="Password" htmlFor="password" error={errors.password?.message}>
        <Input
          id="password"
          type="password"
          autoComplete="new-password"
          placeholder="Minimum 8 characters"
          {...register("password")}
        />
      </FormField>

      <FormField
        label="Confirm Password"
        htmlFor="confirmPassword"
        error={errors.confirmPassword?.message}
      >
        <Input
          id="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Repeat password"
          {...register("confirmPassword")}
        />
      </FormField>

      <p className="text-xs leading-relaxed text-soft-grey">
        By creating an account, you agree to our{" "}
        <Link href="/policies/terms" className="text-gold hover:underline">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/policies/privacy" className="text-gold hover:underline">
          Privacy Policy
        </Link>
        .
      </p>

      <Button type="submit" size="lg" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Creating account..." : "Create Account"}
      </Button>

      <p className="text-center text-sm text-soft-grey">
        Already a member?{" "}
        <Link href="/auth/login" className="text-gold hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
