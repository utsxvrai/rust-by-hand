import Link from "next/link";
import { getAllDays, getStats } from "@/lib/content";
import { formatDate } from "@/lib/format";

export default function Home(): React.JSX.Element {
  const days = [...getAllDays()].reverse();
  const stats = getStats();

  return (
    <>
      <section className="border-b border-line pt-12 pb-10">
        <h1 className="text-[26px] leading-[34px] font-semibold tracking-tight sm:text-[32px] sm:leading-10">
          Learning Rust by hand.
        </h1>
        <p className="mt-4 text-lg leading-[30px] text-warm">
          AI writes most of the code around me now. I want to actually know how. So I&apos;m learning Rust from
          zero, typing every line myself. No autocomplete, no copy-paste.
        </p>
        <p className="mt-6 font-mono text-xs text-muted">
          {stats.days} days · {stats.problems} problems · {stats.errors} compiler errors · {stats.lines} lines typed
        </p>
      </section>

      <section className="pt-10">
        <h2 className="mb-2 font-mono text-[13px] font-medium text-rust-ink">Days</h2>
        <ul>
          {days.map((d) => (
            <li key={d.day} className="border-b border-line last:border-b-0">
              <Link href={`/day/${d.day}`} className="group block py-6">
                <p className="font-mono text-xs">
                  <span className="text-rust-ink">Day {d.day}</span>
                  <span className="text-muted"> · {formatDate(d.date)}</span>
                </p>
                <h3 className="mt-1.5 text-lg leading-[26px] font-semibold tracking-tight group-hover:text-rust-ink">
                  {d.title}
                </h3>
                <p className="mt-1 text-base leading-7 text-warm">{d.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {d.problems.map((p) => (
                    <span
                      key={p.id}
                      className="rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted"
                    >
                      #{p.id} {p.title}
                    </span>
                  ))}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
