"use client";

import Link from "next/link";
import { Button } from "@/components/Button";
import { useCart } from "@/context/CartContext";

export function CartView() {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  if (items.length === 0) {
    return (
      <div className="rounded-md border border-navy/10 bg-cream p-8 text-center shadow-brand">
        <h1 className="display-text text-4xl font-black text-navy">Your cart is empty</h1>
        <p className="mt-3 text-ink/70">Add Saral Shakti staples from the shop to see them here.</p>
        <Link href="/shop" className="mt-6 inline-flex rounded-md bg-saffron px-5 py-3 text-sm font-black text-navy-deep">
          Shop products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
      <div className="space-y-4">
        {items.map((item) => (
          <article key={`${item.slug}-${item.packSize}`} className="rounded-md border border-navy/10 bg-cream p-5 shadow-brand">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="display-text text-2xl font-black text-navy">{item.name}</h2>
                <p className="text-sm font-semibold text-ink/65">{item.packSize} · Rs. {item.price}</p>
              </div>
              <div className="flex items-center gap-3">
                <input
                  aria-label={`Quantity for ${item.name}`}
                  type="number"
                  min="0"
                  value={item.quantity}
                  onChange={(event) =>
                    updateQuantity(item.slug, item.packSize, Number(event.target.value))
                  }
                  className="w-20 rounded-md border border-navy/20 bg-cream px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => removeItem(item.slug, item.packSize)}
                  className="rounded-md px-3 py-2 text-sm font-bold text-saffron hover:bg-wheat"
                >
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <aside className="h-fit rounded-md border border-navy/10 bg-navy p-6 text-cream shadow-brand">
        <h2 className="display-text text-3xl font-black">Cart summary</h2>
        <div className="mt-6 flex items-center justify-between border-t border-cream/15 pt-5">
          <span className="font-bold">Subtotal</span>
          <span className="stat-numeral text-3xl font-black">Rs. {subtotal}</span>
        </div>
        <Button type="button" disabled className="mt-6 w-full cursor-not-allowed opacity-60">
          Proceed to Payment
        </Button>
        <p className="mt-4 text-sm leading-6 text-cream/75">
          Online payments launching soon — for bulk needs, visit our Retailer page.
        </p>
      </aside>
    </div>
  );
}
