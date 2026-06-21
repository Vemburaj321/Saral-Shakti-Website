import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";

export const metadata: Metadata = {
  title: "For Retailers",
  description:
    "Bulk order Saral Shakti staples with indicative MOQs, pricing tiers, and distributor benefits.",
};

const benefits = [
  "Protein staples create a clear premium shelf story beyond regular atta.",
  "Everyday roti consumption supports repeat purchase and household replenishment.",
  "Fortified Atta, FSSAI certification, and Saral Foods Ltd. parentage create trust cues at the point of sale.",
  "A focused three-product line helps stores test the category without overwhelming inventory.",
];

const tiers = [
  ["Starter retail", "25 bags / month", "Single-store trial tier"],
  ["Growth retail", "100 bags / month", "Better visibility and replenishment planning"],
  ["Distributor", "500+ bags / month", "Territory discussion with sales team"],
];

export default function RetailerPage() {
  return (
    <>
      <section className="bg-navy py-16 text-cream">
        <div className="container-shell grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.14em] text-saffron">
              Retailer and distributor supply
            </p>
            <h1 className="display-text mt-3 text-5xl font-black">
              Bring protein staples to a faster-moving everyday shelf.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-cream/78">
              Saral Shakti gives retailers a simple category story: familiar
              staples, fortified with a protein-first positioning shoppers can
              understand quickly.
            </p>
            <ButtonLink href="/retailer/inquiry" className="mt-8">
              Start bulk inquiry
            </ButtonLink>
          </div>
          <div className="grid gap-4">
            {benefits.map((benefit) => (
              <div key={benefit} className="rounded-md bg-cream/10 p-5">
                <p className="font-bold leading-6">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-shell">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.14em] text-saffron">
              Indicative MOQs
            </p>
            <h2 className="display-text mt-3 text-4xl font-black text-navy">
              Placeholder tiers for sales conversations.
            </h2>
            <p className="mt-3 text-sm font-bold text-saffron-deep">
              Indicative — confirm with sales team.
            </p>
          </div>
          <div className="mt-8 overflow-hidden rounded-md border border-navy/10 bg-cream shadow-brand">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-wheat text-navy">
                <tr>
                  <th className="p-4">Tier</th>
                  <th className="p-4">MOQ</th>
                  <th className="p-4">Best for</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-navy/10">
                {tiers.map(([tier, moq, bestFor]) => (
                  <tr key={tier}>
                    <td className="p-4 font-black text-navy">{tier}</td>
                    <td className="p-4">{moq}</td>
                    <td className="p-4">{bestFor}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="bg-wheat py-16">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.14em] text-leaf">
              Distributor voice
            </p>
            <h2 className="display-text mt-3 text-4xl font-black text-navy">
              Built for category education at retail.
            </h2>
          </div>
          {/* Placeholder testimonial copy for future real distributor proof. */}
          <blockquote className="rounded-md bg-cream p-7 shadow-brand">
            <p className="text-xl font-bold leading-8 text-navy">
              “Customers understand atta. The protein story gives us a sharper
              reason to recommend an upgrade.”
            </p>
            <footer className="mt-4 text-sm font-bold text-ink/60">
              Placeholder distributor testimonial
            </footer>
          </blockquote>
        </div>
      </section>
    </>
  );
}
