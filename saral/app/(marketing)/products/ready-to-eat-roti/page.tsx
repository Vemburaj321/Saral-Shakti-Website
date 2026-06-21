import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { PackShot } from "@/components/PackShot";
import { getProduct } from "@/lib/products";

export const metadata: Metadata = {
  title: "Ready-to-Eat Roti",
  description:
    "Saral Shakti Ready-to-Eat Roti offers a convenient protein-forward staple for busy meals.",
};

export default function ReadyToEatRotiPage() {
  const product = getProduct("ready-to-eat-roti")!;

  return (
    <section className="bg-wheat py-16">
      <div className="container-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <PackShot src={product.image} alt={product.imageAlt} title={product.shortName} className="mx-auto w-full max-w-sm" />
        <div>
          <p className="text-sm font-black uppercase tracking-[0.14em] text-leaf">
            Warm-and-serve staple
          </p>
          <h1 className="display-text mt-3 text-5xl font-black text-navy">
            {product.name}
          </h1>
          <p className="mt-5 text-lg leading-8 text-ink/75">{product.detail}</p>
          <p className="mt-4 text-lg leading-8 text-ink/75">
            Designed for lunchboxes, late workdays, travel kitchens, and anyone
            who wants the comfort of roti without starting from flour every time.
          </p>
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
