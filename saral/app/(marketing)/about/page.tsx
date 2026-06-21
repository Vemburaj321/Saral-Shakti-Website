import type { Metadata } from "next";
import { CompositionVisual } from "@/components/CompositionVisual";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about Saral Foods Ltd. and Saral Shakti, a Protein Everyday Staple Platform.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-wheat py-16">
        <div className="container-shell max-w-4xl">
          <p className="text-sm font-black uppercase tracking-[0.14em] text-saffron">
            About Saral Foods Ltd.
          </p>
          <h1 className="display-text mt-3 text-5xl font-black text-navy">
            Saral Shakti is the Protein Everyday Staple Platform from Saral Foods Ltd.
          </h1>
          <p className="mt-6 text-lg leading-8 text-ink/75">
            Saral Shakti begins with a simple belief: nutrition works best when
            it fits the food habits people already trust. Instead of asking
            families to build a separate protein ritual, Saral Foods Ltd. brings
            added protein into staples like atta, dosa mix, and ready-to-eat roti.
          </p>
        </div>
      </section>
      <section className="py-16">
        <div className="container-shell grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.14em] text-leaf">
              Mission
            </p>
            <h2 className="display-text mt-3 text-4xl font-black text-navy">
              Close the everyday protein gap without changing the everyday plate.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-8 text-ink/75">
            <p>
              The brand is built around four real needs: maternal protein
              support during pregnancy and lactation, stronger macronutrient
              habits for fitness-focused adults, more balanced meals for
              blood-sugar-conscious families, and strength preservation for older adults.
            </p>
            <p>
              That is why the flagship atta treats nutrition as the hero
              graphic: 84% wheat flour, 7% soy, 6% besan, 3% gluten, and 18.2g
              protein per 100g.
            </p>
          </div>
        </div>
      </section>
      <section className="pb-16">
        <div className="container-shell">
          <CompositionVisual compact />
        </div>
      </section>
    </>
  );
}
