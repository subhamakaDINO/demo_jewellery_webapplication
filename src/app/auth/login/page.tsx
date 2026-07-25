import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { LoginForm } from "@/features/auth/login-form";
import { Reveal } from "@/components/experience/reveal";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Sign In",
  description: `Sign in to your ${BRAND.name} account — manage orders, wishlists, and appointments.`,
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <>
      <PageHero
        eyebrow="Account"
        title="Welcome Back"
        description="Access your orders, saved pieces, and appointment history."
        centered
      />
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-md px-5 md:px-10">
          <Reveal>
            <div className="glass p-8 md:p-10">
              <LoginForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
