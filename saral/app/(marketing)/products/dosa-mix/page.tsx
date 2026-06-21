import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { PackShot } from "@/components/PackShot";
import { getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Wheat Dosa Mix",
  description:
    "Saral Shakti Wheat Dosa Mix brings the protein everyday staple platform to quick breakfast and tiffin occasions.",
};

export default function DosaMixPage() {
  const product = getProduct("dosa-mix")!;

  return <ProductStory product={product} tone="Quick breakfasts with crisp edges, warm plates, and less morning friction." />;
}

function ProductStory({
  product,
  tone,
}: {
  product: NonNullable<ReturnType<typeof getProduct>>;
  tone: string;
}) {
  return (
    <section className="py-16">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <PackShot src={product.image} alt={product.imageAlt} title={product.shortName} className="mx-auto w-full max-w-sm" />
        <div>
          <p className="text-sm font-black uppercase tracking-[0.14em] text-saffron">
            Protein-forward convenience
          </p>
          <h1 className="display-text mt-3 text-5xl font-black text-navy">
            {product.name}
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink/75">{product.detail}</p>
          <p className="mt-4 text-lg leading-8 text-ink/75">{tone}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={product.shopHref}>Shop pack</ButtonLink>
            <ButtonLink href="/retailer/inquiry" variant="outline">
              Ask about retail supply
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
