import type { Metadata } from "next";
import { AudiencePickerCard } from "@/components/AudiencePickerCard";
import { ButtonLink } from "@/components/Button";
import { CompositionVisual } from "@/components/CompositionVisual";
import { PackShot } from "@/components/PackShot";
import { ProductCard } from "@/components/ProductCard";
import { SegmentCard } from "@/components/SegmentCard";
import { products } from "@/lib/products";
import { segments } from "@/lib/segments";

export const metadata: Metadata = {
  title: "Protein Everyday Staple Platform",
  description:
    "Saral Shakti is Saral Foods Ltd.'s protein-fortified everyday staple platform, led by fortified atta with 18.2g protein per 100g.",
};

export default function HomePage() {
  return (
    <>
      <section className="overflow-hidden bg-gradient-to-br from-saffron via-wheat to-cream">
        <div className="container-shell grid min-h-[calc(100vh-80px)] items-center gap-10 py-12 lg:grid-cols-[1fr_420px]">
          <div className="reveal">
            <p className="text-sm font-black uppercase tracking-[0.14em] text-navy">
              Saral Foods Ltd. presents Saral Shakti
            </p>
            <h1 className="display-text mt-5 max-w-4xl text-[clamp(3rem,8vw,6.8rem)] font-black leading-[0.92] text-navy">
              <em className="not-italic">Atta wohi, shakti nayi</em>
            </h1>
            <p className="mt-5 max-w-2xl text-xl font-semibold leading-8 text-ink">
              The same atta, new strength. A Protein Everyday Staple Platform
              built around the rotis, dosas, and quick meals Indian homes
              already trust.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/shop">Shop Now</ButtonLink>
              <ButtonLink href="/retailer" variant="outline">
                Bulk Orders for Retailers
              </ButtonLink>
            </div>
          </div>
          <div className="reveal stagger-1">
            <PackShot
              src="/images/saral-shakti-pack.png"
              alt="Saral Shakti Fortified Atta 5kg pack front"
              title="Fortified Atta"
              priority
              className="mx-auto max-w-sm rotate-2 border-2 border-navy/10 shadow-brand"
            />
          </div>
        </div>
      </section>

      <section className="bg-navy py-14 text-cream">
        <div className="container-shell">
          <div className="grid gap-5 md:grid-cols-3">
            <AudiencePickerCard
              icon="R"
              title="Retailer"
              copy="Build a protein-staples shelf with clear B2B tiers and distributor support."
              href="/retailer"
              cta="View bulk ordering"
            />
            <AudiencePickerCard
              icon="S"
              title="Shop Direct"
              copy="Bring fortified everyday staples into family meals with cart-ready product packs."
              href="/shop"
              cta="Shop for home"
            />
            <AudiencePickerCard
              icon="P"
              title="Become a Supplier"
              copy="Register wheat, soy, or chana inputs for quality-led procurement conversations."
              href="/procurement"
              cta="Explore sourcing"
            />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-shell">
          <CompositionVisual />
        </div>
      </section>

      <section className="bg-wheat py-16">
        <div className="container-shell">
          <div className="max-w-3xl">
            <p className="text-sm font-black uppercase tracking-[0.14em] text-leaf">
              Who it is for
            </p>
            <h2 className="display-text mt-3 text-4xl font-black text-navy sm:text-5xl">
              Four different protein needs, one daily staple.
            </h2>
          </div>
          <div className="mt-9 grid gap-5 md:grid-cols-2">
            {segments.map((segment, index) => (
              <div key={segment.title} className={`reveal stagger-${Math.min(index, 3)}`}>
                <SegmentCard {...segment} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.14em] text-saffron">
                Product line
              </p>
              <h2 className="display-text mt-3 text-4xl font-black text-navy">
                Protein-forward staples for more moments.
              </h2>
            </div>
            <ButtonLink href="/products" variant="outline">
              View all products
            </ButtonLink>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-navy py-10 text-cream">
        <div className="container-shell flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-3 text-sm font-black">
            <span className="rounded-md bg-cream/10 px-4 py-3">FSSAI certified</span>
            <span className="rounded-md bg-cream/10 px-4 py-3">Fortified Atta</span>
            <span className="rounded-md bg-cream/10 px-4 py-3">Saral Foods Ltd.</span>
          </div>
          <p className="max-w-xl text-sm leading-6 text-cream/78">
            Parent-company credibility meets a focused everyday protein platform
            for homes, retailers, and suppliers.
          </p>
        </div>
      </section>

      <section className="bg-saffron py-14">
        <div className="container-shell grid gap-6 md:grid-cols-2">
          <div>
            <h2 className="display-text text-4xl font-black text-navy-deep">
              Order in bulk
            </h2>
            <p className="mt-3 text-navy-deep/80">
              Indicative MOQs and retailer benefits for protein staples.
            </p>
            <ButtonLink href="/retailer" variant="outline" className="mt-5 bg-cream/30">
              Retailer section
            </ButtonLink>
          </div>
          <div>
            <h2 className="display-text text-4xl font-black text-navy-deep">
              Shop for your family
            </h2>
            <p className="mt-3 text-navy-deep/80">
              Add staples to a client-side cart while payment launch is prepared.
            </p>
            <ButtonLink href="/shop" className="mt-5 bg-navy text-cream hover:bg-navy-deep">
              Shop direct
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
