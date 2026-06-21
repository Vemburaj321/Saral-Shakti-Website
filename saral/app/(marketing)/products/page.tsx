import type { Metadata } from "next";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Saral Shakti Wheat Flour, Wheat Dosa Mix, and Ready-to-Eat Roti.",
};

export default function ProductsPage() {
  return (
    <section className="py-16">
      <div className="container-shell">
        <p className="text-sm font-black uppercase tracking-[0.14em] text-saffron">
          Product line
        </p>
        <h1 className="display-text mt-3 max-w-3xl text-5xl font-black text-navy">
          Everyday staples, rebuilt around protein.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/72">
          Saral Shakti starts with fortified atta and extends the same platform
          thinking into faster, more convenient meal formats.
        </p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
