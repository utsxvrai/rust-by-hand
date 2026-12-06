import Link from "next/link";
import type { Day } from "@/lib/content";

export function DayCard({ day }: { day: Day }): React.JSX.Element {
  return (
    <Link
      href={`/day/${day.day}`}
      className="group relative block rounded-xl border border-line bg-panel p-5 transition-all hover:-translate-y-0.5 hover:border-rust/70 hover:bg-panel-2 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 font-mono text-xs">
        <span>
          <span className="font-bold text-cargo">Compiling</span>{" "}
          <span className="text-ink">day-{String(day.day).padStart(2, "0")}</span>{" "}
          <span className="text-muted">v0.1.0</span>
        </span>
        <time className="text-muted" dateTime={day.date}>
          {day.date}
        </time>
      </div>
      <h3 className="mt-3 text-lg font-bold tracking-tight transition-colors group-hover:text-ember sm:text-xl">
        {day.title}
      </h3>
      <p className="mt-1.5 text-sm leading-relaxed text-muted">{day.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px]">
        {day.problems.map((p) => (
          <span key={p.id} className="rounded-md border border-line bg-bg/60 px-2 py-0.5 text-ink/80">
            #{p.id} {p.title}
          </span>
        ))}
        {day.errors.length > 0 && (
          <span className="rounded-md border border-err/30 bg-err/10 px-2 py-0.5 text-err">
            {day.errors.length} errors survived
          </span>
        )}
      </div>
    </Link>
  );
}
