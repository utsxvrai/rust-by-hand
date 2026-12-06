import type { Metadata } from "next";
import Link from "next/link";
import { getAllSources } from "@/lib/content";

export const metadata: Metadata = { title: "Resources" };

export default function ResourcesPage(): React.JSX.Element {
  const sources = getAllSources();

  return (
    <>
      <header className="border-b border-line pt-10 pb-6">
        <h1 className="text-[26px] leading-[34px] font-semibold tracking-tight sm:text-[32px] sm:leading-10">
          Resources
        </h1>
        <p className="mt-2 text-lg leading-[30px] text-muted">Everything I&apos;ve read so far.</p>
      </header>

      <ul>
        {sources.map((s) => (
          <li key={s.url} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line py-4">
            <a
              href={s.url}
              className="underline decoration-line underline-offset-4 hover:text-rust hover:decoration-rust"
            >
              {s.title}
            </a>
            <span className="flex gap-3 font-mono text-[11px]">
              {s.days.map((d) => (
                <Link key={d} href={`/day/${d}`} className="text-rust-ink hover:text-ink">
                  Day {d}
                </Link>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
