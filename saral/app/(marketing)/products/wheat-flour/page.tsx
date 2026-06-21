import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { CompositionVisual } from "@/components/CompositionVisual";
import { PackShot } from "@/components/PackShot";
import { SegmentCard } from "@/components/SegmentCard";
import { getProduct } from "@/lib/products";
import { segments } from "@/lib/segments";

export const metadata: Metadata = {
  title: "Wheat Flour",
  description:
    "Saral Shakti Wheat Flour is fortified atta with 18.2g protein per 100g and a wheat, soy, besan, gluten composition.",
};

export default function WheatFlourPage() {
  const product = getProduct("wheat-flour")!;

  return (
    <>
      <section className="bg-wheat py-16">
        <div className="container-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <PackShot
            src={product.image}
            alt={product.imageAlt}
            title={product.shortName}
            priority
            className="mx-auto w-full max-w-sm"
          />
          <div>
            <p className="text-sm font-black uppercase tracking-[0.14em] text-leaf">
              Flagship product
            </p>
            <h1 className="display-text mt-3 text-5xl font-black text-navy">
              {product.name}
            </h1>
            <p className="mt-5 text-lg leading-8 text-ink/75">{product.detail}</p>
            <div className="mt-6 flex flex-wrap gap-3 text-sm font-black">
              <span className="rounded-md bg-leaf px-4 py-3 text-cream">
                18.2g protein per 100g
              </span>
              <span className="rounded-md bg-cream px-4 py-3 text-navy">
                5kg pack size
              </span>
              <span className="rounded-md bg-cream px-4 py-3 text-navy">
                FSSAI certified
              </span>
              <span className="rounded-md bg-cream px-4 py-3 text-navy">
                Fortified Atta
              </span>
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/retailer/inquiry">Available for bulk order</ButtonLink>
              <ButtonLink href="/shop/wheat-flour" variant="outline">
                Buy direct
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-shell">
          <CompositionVisual />
        </div>
      </section>

      <section className="bg-cream py-16">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.14em] text-saffron">
              Nutrition panel
            </p>
            <h2 className="display-text mt-3 text-4xl font-black text-navy">
              The numbers behind the daily roti upgrade.
            </h2>
          </div>
          <div className="overflow-hidden rounded-md border border-navy/10 bg-wheat shadow-brand">
            <dl className="divide-y divide-navy/10">
              {[
                ["Protein", "18.2g per 100g"],
                ["Wheat Flour", "84%"],
                ["Soy", "7%"],
                ["Besan (Chickpea Flour)", "6%"],
                ["Gluten", "3%"],
                ["Positioning", "Added protein with all essential amino acids"],
              ].map(([label, value]) => (
                <div key={label} className="grid grid-cols-[1fr_1.1fr] gap-4 p-5">
                  <dt className="font-bold text-navy">{label}</dt>
                  <dd className="stat-numeral font-black text-leaf">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-wheat py-16">
        <div className="container-shell">
          <h2 className="display-text text-4xl font-black text-navy">
            Relevant across everyday protein needs.
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {segments.map((segment) => (
              <SegmentCard key={segment.title} {...segment} compact />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
