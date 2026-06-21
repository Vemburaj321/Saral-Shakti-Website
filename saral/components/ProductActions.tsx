"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/Button";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/lib/products";

const prices: Record<string, number> = {
  "wheat-flour": 325,
  "dosa-mix": 160,
  "ready-to-eat-roti": 90,
};

export function ProductActions({ product }: { product: Product }) {
  const [packSize, setPackSize] = useState(product.packSizes[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useCart();

  const price = useMemo(() => prices[product.slug], [product.slug]);

  return (
    <div className="rounded-md border border-navy/10 bg-cream p-5 shadow-brand">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-bold text-navy">
          Pack size
          <select
            value={packSize}
            onChange={(event) => setPackSize(event.target.value)}
            className="mt-2 w-full rounded-md border border-navy/20 bg-cream px-4 py-3 text-sm"
          >
            {product.packSizes.map((size) => (
              <option key={size}>{size}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-bold text-navy">
          Quantity
          <input
            type="number"
            min="1"
            max="99"
            value={quantity}
            onChange={(event) => setQuantity(Number(event.target.value))}
            className="mt-2 w-full rounded-md border border-navy/20 bg-cream px-4 py-3 text-sm"
          />
        </label>
      </div>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="stat-numeral text-2xl font-black text-navy">Rs. {price}</p>
        <Button
          type="button"
          onClick={() => {
            addItem({
              slug: product.slug,
              name: product.name,
              packSize,
              quantity: Math.max(1, quantity),
              price,
            });
            setAdded(true);
          }}
        >
          Add to cart
        </Button>
      </div>
      {added ? (
        <p className="mt-4 rounded-md bg-leaf/10 px-4 py-3 text-sm font-bold text-leaf">
          Added to cart. Cart state is client-only for this frontend build.
        </p>
      ) : null}
    </div>
  );
}
