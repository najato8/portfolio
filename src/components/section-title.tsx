export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div>
      <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-[40px] sm:leading-tight">
        {title}
      </h2>
      {subtitle && <p className="mt-2 text-base text-muted sm:text-lg">{subtitle}</p>}
    </div>
  );
}
