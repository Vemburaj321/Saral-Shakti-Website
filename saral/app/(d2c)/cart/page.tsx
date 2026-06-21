import type { Metadata } from "next";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = {
  title: "Cart",
  description:
    "Review Saral Shakti cart items. Payments are disabled for this frontend build.",
};

export default function CartPage() {
  return (
    <section className="bg-wheat py-16">
      <div className="container-shell">
        <p className="text-sm font-black uppercase tracking-[0.14em] text-saffron">
          Client-only cart
        </p>
        <h1 className="display-text mt-3 text-5xl font-black text-navy">
          Cart
        </h1>
        <div className="mt-8">
          <CartView />
        </div>
      </div>
    </section>
  );
}
