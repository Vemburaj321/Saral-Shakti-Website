import type { Metadata } from "next";
import { ContactForm } from "@/components/InquiryForms";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Saral Foods Ltd. about Saral Shakti.",
};

export default function ContactPage() {
  return (
    <section className="py-16">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.14em] text-saffron">
            Contact
          </p>
          <h1 className="display-text mt-3 text-5xl font-black text-navy">
            Talk to Saral Foods Ltd.
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink/75">
            Send a general message about Saral Shakti, retail supply, procurement,
            or product questions.
          </p>
          <div className="mt-8 rounded-md bg-wheat p-5">
            <h2 className="display-text text-2xl font-black text-navy">
              Company info
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink/75">
              Saral Foods Ltd.
              <br />
              Saral Shakti — Protein Everyday Staple Platform
              <br />
              General inquiries: hello@saralshakti.example
            </p>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
