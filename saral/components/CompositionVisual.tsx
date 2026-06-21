import { composition } from "@/lib/products";
import { StatCounter } from "@/components/StatCounter";

export function CompositionVisual({ compact = false }: { compact?: boolean }) {
  return (
    <section
      className={`grid gap-8 rounded-md border border-navy/10 bg-cream p-6 shadow-brand ${compact ? "" : "lg:grid-cols-[1.1fr_0.9fr] lg:p-8"}`}
      aria-label="Saral Shakti wheat flour composition"
    >
      <div>
        <p className="text-sm font-black uppercase tracking-[0.14em] text-leaf">
          Flagship composition
        </p>
        <h2 className="display-text mt-3 text-3xl font-black text-navy sm:text-4xl">
          Wheat-led atta, fortified with protein-forward inputs.
        </h2>
        <div className="mt-7 overflow-hidden rounded-md border border-navy/15 bg-wheat">
          <div className="flex h-16 w-full" role="img" aria-label="84 percent wheat flour, 7 percent soy, 6 percent besan, 3 percent gluten">
            {composition.map((item) => (
              <div
                key={item.label}
                className={`${item.color} h-full`}
                style={{ width: `${item.value}%` }}
                title={`${item.label}: ${item.value}%`}
              />
            ))}
          </div>
        </div>
        <div className="mt-5 grid gap-3 sm:grid-cols-4">
          {composition.map((item) => (
            <div key={item.label} className="rounded-md bg-wheat/70 p-3">
              <p className="stat-numeral text-2xl font-black text-navy">
                <StatCounter value={item.value} suffix="%" />
              </p>
              <p className="mt-1 text-xs font-bold text-ink/70">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-col justify-center rounded-md bg-navy p-6 text-cream">
        <p className="text-sm font-black uppercase tracking-[0.14em] text-wheat">
          Protein signature
        </p>
        <p className="stat-numeral mt-4 text-6xl font-black text-leaf sm:text-7xl">
          <StatCounter value={18.2} decimals={1} suffix="g" />
        </p>
        <p className="mt-2 text-lg font-bold">protein per 100g</p>
        <p className="mt-5 text-sm leading-6 text-cream/78">
          Added protein with all essential amino acids, presented as a precise
          daily staple upgrade rather than a separate supplement habit.
        </p>
      </div>
    </section>
  );
}
