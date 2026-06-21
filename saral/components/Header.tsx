"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { ButtonLink } from "@/components/Button";

const productLinks = [
  { href: "/products", label: "All products" },
  { href: "/products/wheat-flour", label: "Wheat Flour" },
  { href: "/products/dosa-mix", label: "Dosa Mix" },
  { href: "/products/ready-to-eat-roti", label: "Ready-to-Eat Roti" },
];

const navLinks = [
  { href: "/retailer", label: "For Retailers" },
  { href: "/shop", label: "Shop" },
  { href: "/procurement", label: "For Suppliers" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-cream/95 backdrop-blur">
      <div className="container-shell flex min-h-20 items-center gap-4">
        <Link href="/" className="flex items-center gap-3" aria-label="Saral Shakti home">
          <span className="grid size-11 place-items-center rounded-md bg-saffron font-display text-xl font-black text-navy-deep">
            SS
          </span>
          <span className="leading-tight">
            <span className="display-text block text-lg font-black text-navy">
              Saral Shakti
            </span>
            <span className="block text-xs font-semibold text-ink/70">
              Saral Foods Ltd.
            </span>
          </span>
        </Link>

        <nav className="ml-auto hidden items-center gap-1 lg:flex" aria-label="Primary">
          <div className="group relative">
            <Link
              href="/products"
              className="rounded-md px-3 py-2 text-sm font-bold text-navy hover:bg-wheat"
            >
              Products
            </Link>
            <div className="invisible absolute left-0 top-full w-56 translate-y-2 rounded-md border border-navy/10 bg-cream p-2 opacity-0 shadow-brand transition group-hover:visible group-hover:translate-y-1 group-hover:opacity-100">
              {productLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-md px-3 py-2 text-sm font-semibold text-ink hover:bg-wheat"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-md px-3 py-2 text-sm font-bold text-navy hover:bg-wheat"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/cart"
          className="ml-auto rounded-md px-3 py-2 text-sm font-bold text-navy hover:bg-wheat lg:ml-0"
          aria-label={`Cart with ${count} items`}
        >
          Cart ({count})
        </Link>
        <ButtonLink href="/shop" className="hidden sm:inline-flex">
          Shop Now
        </ButtonLink>
        <button
          type="button"
          className="grid size-11 place-items-center rounded-md border border-navy/20 text-navy lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="text-xl font-bold">{open ? "x" : "="}</span>
        </button>
      </div>

      {open ? (
        <div className="border-t border-navy/10 bg-cream lg:hidden">
          <nav className="container-shell grid gap-2 py-4" aria-label="Mobile">
            {[...productLinks, ...navLinks].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-3 font-bold text-navy hover:bg-wheat"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <ButtonLink href="/shop" className="mt-2 sm:hidden">
              Shop Now
            </ButtonLink>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
