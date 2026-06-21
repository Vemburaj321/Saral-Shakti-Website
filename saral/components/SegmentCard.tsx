export function SegmentCard({
  icon,
  title,
  stat,
  statLine,
  copy,
  compact = false,
}: {
  icon: string;
  title: string;
  stat: string;
  statLine: string;
  copy: string;
  compact?: boolean;
}) {
  return (
    <article className="rounded-md border border-navy/10 bg-cream p-6 shadow-brand">
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-md bg-wheat text-lg font-black text-navy">
          {icon}
        </span>
        <div>
          <h3 className="display-text text-2xl font-black text-navy">{title}</h3>
          <p className="stat-numeral mt-2 text-3xl font-black text-leaf">
            {stat}
          </p>
        </div>
      </div>
      <p className="mt-4 text-sm font-bold leading-6 text-navy">{statLine}</p>
      {!compact ? (
        <p className="mt-3 text-sm leading-6 text-ink/74">{copy}</p>
      ) : null}
    </article>
  );
}
