import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/CodeBlock";
import { CompilerError } from "@/components/CompilerError";
import { InlineCode } from "@/components/InlineCode";
import { Section } from "@/components/Section";
import { TweetCard } from "@/components/TweetCard";
import { getAllDays, getDay, leetcodeUrl } from "@/lib/content";
import { renderMarkdown } from "@/lib/render";

export function generateStaticParams(): { n: string }[] {
  return getAllDays().map((d) => ({ n: String(d.day) }));
}

export async function generateMetadata({ params }: PageProps<"/day/[n]">): Promise<Metadata> {
  const { n } = await params;
  const day = getDay(Number(n));
  if (!day) return {};
  return { title: `Day ${day.day}: ${day.title}`, description: day.summary };
}

const DIFFICULTY_STYLE = {
  easy: "border-cargo/40 bg-cargo/10 text-cargo",
  medium: "border-warn/40 bg-warn/10 text-warn",
  hard: "border-err/40 bg-err/10 text-err",
} as const;

export default async function DayPage({ params }: PageProps<"/day/[n]">): Promise<React.JSX.Element> {
  const { n } = await params;
  const day = getDay(Number(n));
  if (!day) notFound();

  const all = getAllDays();
  const prev = all.find((d) => d.day === day.day - 1);
  const next = all.find((d) => d.day === day.day + 1);
  const notesHtml = day.body ? await renderMarkdown(day.body) : "";
  let section = 0;

  return (
    <article className="pt-12 sm:pt-16">
      <p className="font-mono text-xs text-muted sm:text-sm">
        <span className="font-bold text-cargo">{"   Compiling"}</span> day-{String(day.day).padStart(2, "0")} v0.1.0
        (<time dateTime={day.date}>{day.date}</time>)
      </p>
      <h1 className="mt-4 text-3xl leading-tight font-black tracking-tight sm:text-5xl">
        <span className="text-rust">Day {day.day}:</span> {day.title}
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{day.summary}</p>

      {day.read.length > 0 && (
        <Section index={++section} title="what i read">
          <ul className="grid gap-2">
            {day.read.map((r) => (
              <li key={r} className="flex gap-3 leading-relaxed">
                <span className="font-mono text-rust">→</span>
                <InlineCode text={r} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {day.sources.length > 0 && (
        <Section index={++section} title="sources">
          <ul className="grid gap-2 sm:grid-cols-2">
            {day.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  className="flex h-full items-center gap-3 rounded-lg border border-line bg-panel px-4 py-3 text-sm transition-colors hover:border-rust/70 hover:bg-panel-2"
                >
                  <span aria-hidden>📖</span>
                  <span>{s.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {day.problems.length > 0 && (
        <Section index={++section} title="solved">
          <div className="grid gap-10">
            {day.problems.map((p) => (
              <div key={p.id}>
                <div className="mb-4 flex flex-wrap items-center gap-3">
                  <a
                    href={leetcodeUrl(p.slug)}
                    className="text-lg font-bold underline-offset-4 hover:text-ember hover:underline"
                  >
                    {p.id}. {p.title} ↗
                  </a>
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[11px] ${DIFFICULTY_STYLE[p.difficulty]}`}
                  >
                    {p.difficulty}
                  </span>
                  <span className="font-mono text-[11px] text-cargo">✓ accepted</span>
                </div>
                <div className="grid gap-4">
                  {(day.solutions[p.id] ?? []).map((s) => (
                    <CodeBlock key={s.file} file={s.file} label={s.label} code={s.code} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      {day.errors.length > 0 && (
        <Section index={++section} title="errors i hit">
          <div className="grid gap-4">
            {day.errors.map((e, i) => (
              <CompilerError key={`${e.message}-${i}`} entry={e} />
            ))}
          </div>
        </Section>
      )}

      {day.learnings.length > 0 && (
        <Section index={++section} title="learnings">
          <ol className="grid gap-3">
            {day.learnings.map((l, i) => (
              <li key={l} className="flex gap-4 rounded-lg border border-line bg-panel px-4 py-3 leading-relaxed">
                <span className="font-mono font-bold text-ember">{i + 1}</span>
                <InlineCode text={l} />
              </li>
            ))}
          </ol>
        </Section>
      )}

      {notesHtml && (
        <Section index={++section} title="notes">
          <div className="notes" dangerouslySetInnerHTML={{ __html: notesHtml }} />
        </Section>
      )}

      {day.tweets.length > 0 && (
        <Section index={++section} title="posted on x">
          <div className="grid gap-4 sm:grid-cols-2">
            {day.tweets.map((t) => (
              <TweetCard key={t.label} tweet={t} />
            ))}
          </div>
        </Section>
      )}

      <nav className="mt-16 flex justify-between gap-4 border-t border-line/60 pt-6 font-mono text-sm">
        {prev ? (
          <Link href={`/day/${prev.day}`} className="text-muted hover:text-ember">
            ← day {prev.day}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/day/${next.day}`} className="text-muted hover:text-ember">
            day {next.day} →
          </Link>
        ) : (
          <span className="text-muted/60">day {day.day + 1}: compiling…</span>
        )}
      </nav>
    </article>
  );
}
