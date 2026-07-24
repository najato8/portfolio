import {
  Code2,
  Database,
  Table,
  LineChart,
  Brain,
  BrainCircuit,
  Globe,
  Wrench,
  DatabaseZap,
} from "lucide-react";
import type { SkillCategory } from "@/lib/content";

type IconType = React.ComponentType<{ className?: string }>;

const CATEGORY_ICONS: Record<SkillCategory["id"], IconType> = {
  programming: Code2,
  dataai: BrainCircuit,
  web: Globe,
  databases: Database,
  tools: Wrench,
};

/** Brand logos via the devicon CDN. */
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";
const LOGOS: Record<string, string> = {
  python: `${DEVICON}/python/python-original.svg`,
  java: `${DEVICON}/java/java-original.svg`,
  c: `${DEVICON}/c/c-original.svg`,
  javascript: `${DEVICON}/javascript/javascript-original.svg`,
  pandas: `${DEVICON}/pandas/pandas-original.svg`,
  sklearn: `${DEVICON}/scikitlearn/scikitlearn-original.svg`,
  numpy: `${DEVICON}/numpy/numpy-original.svg`,
  html: `${DEVICON}/html5/html5-original.svg`,
  css: `${DEVICON}/css3/css3-original.svg`,
  php: `${DEVICON}/php/php-original.svg`,
  flask: `${DEVICON}/flask/flask-original.svg`,
  mysql: `${DEVICON}/mysql/mysql-original.svg`,
  oracle: `${DEVICON}/oracle/oracle-original.svg`,
  git: `${DEVICON}/git/git-original.svg`,
  vscode: `${DEVICON}/vscode/vscode-original.svg`,
  intellij: `${DEVICON}/intellij/intellij-original.svg`,
  eclipse: `${DEVICON}/eclipse/eclipse-original.svg`,
  anaconda: `${DEVICON}/anaconda/anaconda-original.svg`,
};

/** Fallback lucide icons for skills without a brand logo. */
const FALLBACK_ICONS: Record<string, IconType> = {
  sql: Database,
  ml: Brain,
  "data-analysis": LineChart,
  "sql-developer": DatabaseZap,
  plsql: Table,
};

export function SkillCard({ category }: { category: SkillCategory }) {
  const CatIcon = CATEGORY_ICONS[category.id];

  return (
    <article className="flex h-full flex-col rounded-[24px] border border-border bg-card/60 p-6 shadow-sm backdrop-blur-xl transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-[#6C63FF]/50 hover:shadow-[0_20px_44px_-18px_rgba(108,99,255,0.4)] motion-reduce:hover:translate-y-0">
      {/* Header */}
      <div className="flex items-start gap-3 border-b border-border/70 pb-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#6C63FF]/10 text-[#6C63FF] ring-1 ring-inset ring-[#6C63FF]/15 dark:bg-[#6C63FF]/15">
          <CatIcon className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h3 className="text-base font-bold tracking-tight text-foreground">{category.name}</h3>
          <p className="mt-1 text-[13px] leading-snug text-muted-foreground">
            {category.description}
          </p>
        </div>
      </div>

      {/* Skills — recognizable logo chips, no self-rated meters */}
      <ul className="mt-5 flex flex-wrap gap-2">
        {category.skills.map((skill) => {
          const logo = LOGOS[skill.id];
          const Fallback = FALLBACK_ICONS[skill.id] ?? Code2;
          return (
            <li key={skill.id}>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/70 py-1.5 pl-1.5 pr-3.5 transition-colors duration-200 hover:border-[#6C63FF]/50 hover:bg-[#6C63FF]/[0.05]">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-border bg-white shadow-sm">
                  {logo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={logo} alt="" loading="lazy" className="object-contain" style={{ height: 14, width: 14 }} />
                  ) : (
                    <Fallback className="h-3.5 w-3.5 text-[#6C63FF]" />
                  )}
                </span>
                <span className="whitespace-nowrap text-[13px] font-medium text-foreground">{skill.name}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </article>
  );
}
