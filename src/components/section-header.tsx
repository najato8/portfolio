import { Reveal } from "@/components/motion/Reveal";

export function SectionHeader({
  index,
  title,
  subtitle,
}: {
  index: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <Reveal>
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs text-accent">{index}</span>
        <div className="h-px flex-1 max-w-16 bg-border" />
      </div>
      <h2 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight">{title}</h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-base text-muted-foreground">{subtitle}</p>
      )}
    </Reveal>
  );
}
