import type { Metadata } from "next";
import Link from "next/link";
import { getAllSources } from "@/lib/content";

export const metadata: Metadata = { title: "Resources" };

export default function ResourcesPage(): React.JSX.Element {
  const sources = getAllSources();

  return (
    <div className="pt-12 sm:pt-16">
      <p className="font-mono text-xs text-muted sm:text-sm">
        <span className="text-rust">$</span> cargo doc --open
      </p>
      <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">Resources</h1>
      <p className="mt-3 text-muted">Everything I&apos;ve read so far, and which day I used it.</p>

      <ul className="mt-10 grid gap-3">
        {sources.map((s) => (
          <li
            key={s.url}
            className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-panel px-4 py-3 sm:px-5"
          >
            <a href={s.url} className="flex items-center gap-3 hover:text-ember">
              <span aria-hidden>📖</span>
              <span>{s.title}</span>
            </a>
            <span className="flex gap-2 font-mono text-[11px]">
              {s.days.map((d) => (
                <Link
                  key={d}
                  href={`/day/${d}`}
                  className="rounded-md border border-line px-2 py-0.5 text-muted hover:border-rust hover:text-ember"
                >
                  day {d}
                </Link>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
