import type { Metadata } from "next";
import { RetailerInquiryForm } from "@/components/InquiryForms";

export const metadata: Metadata = {
  title: "Retailer Inquiry",
  description: "Submit a Saral Shakti bulk order inquiry.",
};

export default function RetailerInquiryPage() {
  return (
    <section className="py-16">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.14em] text-saffron">
            Bulk order inquiry
          </p>
          <h1 className="display-text mt-3 text-5xl font-black text-navy">
            Tell us about your retail requirement.
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink/75">
            This form validates locally and posts to a stubbed API route that
            logs the payload for future CRM or email integration.
          </p>
        </div>
        <RetailerInquiryForm />
      </div>
    </section>
  );
}
