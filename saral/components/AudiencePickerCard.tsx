import Link from "next/link";

export function AudiencePickerCard({
  icon,
  title,
  copy,
  href,
  cta,
}: {
  icon: string;
  title: string;
  copy: string;
  href: string;
  cta: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-md border border-navy/10 bg-cream p-6 shadow-brand transition hover:-translate-y-1 hover:border-saffron"
    >
      <span className="grid size-12 place-items-center rounded-md bg-navy text-lg font-black text-cream">
        {icon}
      </span>
      <h2 className="display-text mt-5 text-2xl font-black text-navy">{title}</h2>
      <p className="mt-3 text-sm leading-6 text-ink/75">{copy}</p>
      <p className="mt-5 text-sm font-black text-saffron group-hover:text-saffron-deep">
        {cta}
      </p>
    </Link>
  );
}
