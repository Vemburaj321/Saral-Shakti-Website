import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompositionVisual } from "@/components/CompositionVisual";
import { PackShot } from "@/components/PackShot";
import { ProductActions } from "@/components/ProductActions";
import { getProduct, products } from "@/lib/products";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    return { title: "Product not found" };
  }

  return {
    title: product.name,
    description: product.descriptor,
  };
}

export default async function ShopProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="py-16">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <PackShot
          src={product.image}
          alt={product.imageAlt}
          title={product.shortName}
          className="mx-auto w-full max-w-sm"
          priority
        />
        <div>
          <p className="text-sm font-black uppercase tracking-[0.14em] text-saffron">
            Shop pack
          </p>
          <h1 className="display-text mt-3 text-5xl font-black text-navy">
            {product.name}
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink/75">{product.detail}</p>
          <div className="mt-7">
            <ProductActions product={product} />
          </div>
          <div className="mt-8 rounded-md bg-wheat p-5">
            <h2 className="display-text text-2xl font-black text-navy">
              Nutrition and relevance
            </h2>
            <p className="mt-3 text-sm leading-6 text-ink/72">
              Saral Shakti is positioned around the protein gap in everyday
              Indian diets, from maternal care and fitness to blood-sugar
              awareness and strength in later adulthood.
            </p>
          </div>
        </div>
      </div>
      {product.nutrition ? (
        <div className="container-shell mt-14">
          <CompositionVisual compact />
        </div>
      ) : null}
    </section>
  );
}
