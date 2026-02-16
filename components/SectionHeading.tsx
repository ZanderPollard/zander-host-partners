export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="max-w-3xl space-y-2">
      <h2 className="text-2xl font-bold tracking-tight text-brand-900 sm:text-3xl">{title}</h2>
      {subtitle ? <p className="text-slate-700">{subtitle}</p> : null}
    </div>
  );
}
