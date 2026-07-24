type IconType = React.ComponentType<{ className?: string }>;

type AboutCardProps = {
  icon: IconType;
  number: string;
  title: string;
  body: string;
};

const ACCENT = "#6C63FF";

export function AboutCard({ icon: Icon, number, title, body }: AboutCardProps) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-border bg-card/60 p-7 shadow-sm backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#6C63FF]/60 hover:shadow-[0_22px_50px_-16px_rgba(108,99,255,0.45)] motion-reduce:hover:translate-y-0 sm:p-8">
      {/* Watermark number */}
      <span className="pointer-events-none absolute bottom-4 right-5 select-none text-5xl font-extrabold leading-none tracking-tight text-[#6C63FF]/10 transition-colors duration-300 group-hover:text-[#6C63FF]/20">
        {number}
      </span>

      {/* Icon container — rotates gently on hover */}
      <span
        className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6C63FF]/10 text-[#6C63FF] ring-1 ring-inset ring-[#6C63FF]/15 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-105 motion-reduce:transform-none dark:bg-[#6C63FF]/15"
        style={{ color: ACCENT }}
      >
        <Icon className="h-5 w-5" />
      </span>

      <h3 className="mt-5 text-xl font-bold tracking-tight text-foreground">{title}</h3>
      <span className="mt-3 h-0.5 w-8 rounded-full bg-[#6C63FF]/50" />
      <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">{body}</p>
    </article>
  );
}
