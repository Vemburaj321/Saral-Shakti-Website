import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";

export const metadata: Metadata = {
  title: "For Suppliers",
  description:
    "Register wheat, soy, or chana supply interest for Saral Shakti procurement.",
};

const standards = [
  "Moisture content targets and grading checks confirmed per commodity before purchase.",
  "Clean, sorted lots preferred for smoother flour and ingredient processing.",
  "Delivery terms, storage readiness, and documentation reviewed before procurement confirmation.",
  "Indicative standards only — final terms depend on seasonal quality and procurement team approval.",
];

export default function ProcurementPage() {
  return (
    <>
      <section className="bg-leaf py-16 text-cream">
        <div className="container-shell grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.14em] text-wheat">
              Farmer and supplier procurement
            </p>
            <h1 className="display-text mt-3 text-5xl font-black">
              Source the inputs behind a stronger everyday staple.
            </h1>
            <p className="mt-5 text-lg leading-8 text-cream/82">
              Saral Shakti sources wheat, soy, and chana/besan inputs for a
              fortified staple platform that depends on consistent quality and
              practical supplier relationships.
            </p>
            <ButtonLink href="/procurement/register" className="mt-8">
              Register as supplier
            </ButtonLink>
          </div>
          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {["Wheat", "Soy", "Chana / besan inputs"].map((item) => (
              <div key={item} className="rounded-md bg-cream/12 p-5">
                <p className="display-text text-2xl font-black">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.14em] text-saffron">
              Quality standards
            </p>
            <h2 className="display-text mt-3 text-4xl font-black text-navy">
              Practical, transparent sourcing expectations.
            </h2>
          </div>
          <div className="grid gap-4">
            {standards.map((standard) => (
              <div key={standard} className="rounded-md border border-navy/10 bg-cream p-5 shadow-brand">
                <p className="font-bold leading-6 text-ink/78">{standard}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-wheat py-16">
        <div className="container-shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="display-text text-4xl font-black text-navy">
              Start with a supplier registration.
            </h2>
            <p className="mt-3 text-ink/75">
              Share your produce, location, and estimated volume for a procurement review.
            </p>
          </div>
          <ButtonLink href="/procurement/register">Register now</ButtonLink>
        </div>
      </section>
    </>
  );
}
