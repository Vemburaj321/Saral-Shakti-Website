export type ProductSlug = "wheat-flour" | "dosa-mix" | "ready-to-eat-roti";

export type Product = {
  slug: ProductSlug;
  name: string;
  shortName: string;
  descriptor: string;
  detail: string;
  image: string;
  imageAlt: string;
  href: string;
  shopHref: string;
  packSizes: string[];
  proteinBadge?: string;
  nutrition?: {
    protein: string;
    composition: { label: string; value: number; color: string }[];
    notes: string[];
  };
};

export const composition = [
  { label: "Wheat Flour", value: 84, color: "bg-saffron" },
  { label: "Soy", value: 7, color: "bg-leaf" },
  { label: "Besan", value: 6, color: "bg-wheat" },
  { label: "Gluten", value: 3, color: "bg-navy" },
];

export const products: Product[] = [
  {
    slug: "wheat-flour",
    name: "Saral Shakti Wheat Flour",
    shortName: "Wheat Flour",
    descriptor: "Fortified atta with 18.2g protein per 100g.",
    detail:
      "The flagship Saral Shakti atta keeps everyday rotis familiar while adding protein with all essential amino acids through a precise wheat, soy, besan, and gluten blend.",
    image: "/images/saral-shakti-pack.png",
    imageAlt: "Saral Shakti Fortified Atta 5kg pack front",
    href: "/products/wheat-flour",
    shopHref: "/shop/wheat-flour",
    packSizes: ["5kg"],
    proteinBadge: "18.2g protein / 100g",
    nutrition: {
      protein: "18.2g",
      composition,
      notes: [
        "Added protein with all essential amino acids",
        "FSSAI certified",
        "Fortified Atta",
        "5kg pack size shown on reference packaging",
      ],
    },
  },
  {
    slug: "dosa-mix",
    name: "Saral Shakti Wheat Dosa Mix",
    shortName: "Wheat Dosa Mix",
    descriptor: "A quick, protein-forward breakfast staple.",
    detail:
      "Made for weekday mornings and evening tiffin plates, this dosa mix carries the Saral Shakti protein everyday staple idea into a crisp, comforting format.",
    image: "/images/dosa-mix-pack.png",
    imageAlt: "Saral Shakti Wheat Dosa Mix pack",
    href: "/products/dosa-mix",
    shopHref: "/shop/dosa-mix",
    packSizes: ["500g", "1kg"],
  },
  {
    slug: "ready-to-eat-roti",
    name: "Saral Shakti Ready-to-Eat Roti",
    shortName: "Ready-to-Eat Roti",
    descriptor: "Soft, convenient rotis for busy meals.",
    detail:
      "A warm-and-serve option for families, hostels, offices, and travel days when the meal still needs to feel grounded in the everyday roti habit.",
    image: "/images/rte-roti-pack.png",
    imageAlt: "Saral Shakti Ready-to-Eat Roti pack",
    href: "/products/ready-to-eat-roti",
    shopHref: "/shop/ready-to-eat-roti",
    packSizes: ["Pack of 6", "Pack of 12"],
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
