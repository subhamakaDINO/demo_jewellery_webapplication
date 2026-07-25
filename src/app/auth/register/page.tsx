import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { RegisterForm } from "@/features/auth/register-form";
import { Reveal } from "@/components/experience/reveal";
import { BRAND } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Create Account",
  description: `Join ${BRAND.name} — save favourites, track orders, and book private consultations.`,
  robots: { index: false, follow: false },
};

export default function RegisterPage() {
  return (
    <>
      <PageHero
        eyebrow="Account"
        title="Join Aurelia"
        description="Create your account to save wishlists, track orders, and access exclusive previews."
        centered
      />
      <section className="pb-24 md:pb-32">
        <div className="mx-auto max-w-md px-5 md:px-10">
          <Reveal>
            <div className="glass p-8 md:p-10">
              <RegisterForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
