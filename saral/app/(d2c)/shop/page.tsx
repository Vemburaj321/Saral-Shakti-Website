import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Shop",
  description:
    "Shop Saral Shakti staples through a frontend cart experience. Online payments are launching soon.",
};

export default function ShopPage() {
  return (
    <section className="bg-wheat py-16">
      <div className="container-shell">
        <p className="text-sm font-black uppercase tracking-[0.14em] text-saffron">
          Shop direct
        </p>
        <h1 className="display-text mt-3 max-w-3xl text-5xl font-black text-navy">
          Protein-forward staples for home kitchens.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/75">
          Add products to a client-state cart in this frontend build. Checkout
          and payment integrations are intentionally stubbed.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} shop />
          ))}
        </div>
      </div>
    </section>
  );
}
