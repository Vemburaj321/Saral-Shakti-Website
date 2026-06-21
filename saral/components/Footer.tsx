import Link from "next/link";

const columns = [
  {
    title: "Products",
    links: [
      ["Wheat Flour", "/products/wheat-flour"],
      ["Wheat Dosa Mix", "/products/dosa-mix"],
      ["Ready-to-Eat Roti", "/products/ready-to-eat-roti"],
    ],
  },
  {
    title: "For Retailers",
    links: [
      ["Bulk orders", "/retailer"],
      ["Inquiry form", "/retailer/inquiry"],
    ],
  },
  {
    title: "For Suppliers",
    links: [
      ["Procurement", "/procurement"],
      ["Register", "/procurement/register"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About", "/about"],
      ["Contact", "/contact"],
      ["Shop", "/shop"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-navy-deep text-cream">
      <div className="container-shell grid gap-10 py-14 lg:grid-cols-[1.2fr_2fr]">
        <div>
          <p className="display-text text-3xl font-black">Saral Shakti</p>
          <p className="mt-3 max-w-sm text-sm leading-6 text-cream/75">
            A Protein Everyday Staple Platform from Saral Foods Ltd., built
            around the foods Indian homes already cook every day.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 text-xs font-bold">
            <span className="rounded-md border border-cream/25 px-3 py-2">
              FSSAI certified
            </span>
            <span className="rounded-md border border-cream/25 px-3 py-2">
              Fortified Atta
            </span>
          </div>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {columns.map((column) => (
            <div key={column.title}>
              <h2 className="text-sm font-black uppercase tracking-[0.12em] text-wheat">
                {column.title}
              </h2>
              <ul className="mt-4 space-y-3 text-sm">
                {column.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className="text-cream/75 hover:text-saffron">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-cream/10 py-5">
        <div className="container-shell flex flex-col gap-2 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Saral Foods Ltd. All rights reserved.</p>
          <p>Online payments and production integrations are stubbed for this frontend build.</p>
        </div>
      </div>
    </footer>
  );
}
