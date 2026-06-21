import type { Metadata } from "next";
import { SupplierRegisterForm } from "@/components/InquiryForms";

export const metadata: Metadata = {
  title: "Supplier Registration",
  description: "Register as a Saral Shakti wheat, soy, or chana supplier.",
};

export default function SupplierRegisterPage() {
  return (
    <section className="bg-wheat py-16">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.14em] text-leaf">
            Supplier registration
          </p>
          <h1 className="display-text mt-3 text-5xl font-black text-navy">
            Register wheat, soy, or chana supply interest.
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink/75">
            The API route validates the payload and logs it locally, with a TODO
            for real procurement workflow integration.
          </p>
        </div>
        <SupplierRegisterForm />
      </div>
    </section>
  );
}
