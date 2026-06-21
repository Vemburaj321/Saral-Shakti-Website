import { ButtonLink } from "@/components/Button";
import { PackShot } from "@/components/PackShot";
import type { Product } from "@/lib/products";

export function ProductCard({
  product,
  shop = false,
}: {
  product: Product;
  shop?: boolean;
}) {
  return (
    <article className="flex h-full flex-col rounded-md border border-navy/10 bg-cream p-5 shadow-brand transition hover:-translate-y-1 hover:border-saffron">
      <PackShot
        src={product.image}
        alt={product.imageAlt}
        title={product.shortName}
        className="bg-wheat/60"
      />
      <div className="mt-5 flex flex-1 flex-col">
        {product.proteinBadge ? (
          <p className="mb-3 w-fit rounded-md bg-leaf px-3 py-1 text-xs font-black text-cream">
            {product.proteinBadge}
          </p>
        ) : null}
        <h2 className="display-text text-2xl font-black text-navy">
          {product.name}
        </h2>
        <p className="mt-3 text-sm leading-6 text-ink/75">{product.descriptor}</p>
        <div className="mt-auto pt-5">
          <ButtonLink href={shop ? product.shopHref : product.href} variant="outline" className="w-full">
            {shop ? "View pack" : "Explore product"}
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
