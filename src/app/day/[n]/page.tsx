import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/CodeBlock";
import { CompilerError } from "@/components/CompilerError";
import { InlineCode } from "@/components/InlineCode";
import { Section } from "@/components/Section";
import { TweetCard } from "@/components/TweetCard";
import { getAllDays, getDay, leetcodeUrl } from "@/lib/content";
import { formatDate } from "@/lib/format";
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

const TAG = "rounded border border-line px-2 py-0.5 font-mono text-[11px] text-muted";

export default async function DayPage({ params }: PageProps<"/day/[n]">): Promise<React.JSX.Element> {
  const { n } = await params;
  const day = getDay(Number(n));
  if (!day) notFound();

  const all = getAllDays();
  const prev = all.find((d) => d.day === day.day - 1);
  const next = all.find((d) => d.day === day.day + 1);
  const notesHtml = day.body ? await renderMarkdown(day.body) : "";

  return (
    <article>
      <header className="border-b border-line pt-10 pb-6">
        <p className="mb-2 font-mono text-xs text-muted">
          Day {day.day} · {formatDate(day.date)}
        </p>
        <h1 className="mb-4 text-[26px] leading-[34px] font-semibold tracking-tight sm:text-[32px] sm:leading-10">
          {day.title}
        </h1>
        <p className="text-lg leading-[30px] text-muted">{day.summary}</p>
      </header>

      {day.read.length > 0 && (
        <Section title="What I read">
          <ul className="list-disc space-y-2 pl-5 leading-7">
            {day.read.map((r) => (
              <li key={r}>
                <InlineCode text={r} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {day.sources.length > 0 && (
        <Section title="Sources">
          <ul className="space-y-2 leading-7">
            {day.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  className="underline decoration-line underline-offset-4 hover:text-rust hover:decoration-rust"
                >
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {day.problems.length > 0 && (
        <Section title="Solved">
          <div className="space-y-8">
            {day.problems.map((p) => (
              <div key={p.id}>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <a href={leetcodeUrl(p.slug)} className="font-medium hover:text-rust">
                    {p.id}. {p.title} ↗
                  </a>
                  <span className="flex gap-1">
                    <span className={TAG}>{p.difficulty}</span>
                    <span className="rounded border border-rust px-2 py-0.5 font-mono text-[11px] text-rust">
                      accepted
                    </span>
                  </span>
                </div>
                <div className="space-y-4">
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
        <Section title="Errors I hit">
          <div className="space-y-6">
            {day.errors.map((e, i) => (
              <CompilerError key={`${e.message}-${i}`} entry={e} />
            ))}
          </div>
        </Section>
      )}

      {day.learnings.length > 0 && (
        <Section title="Learnings">
          <ol className="list-decimal space-y-2 pl-5 leading-7">
            {day.learnings.map((l) => (
              <li key={l}>
                <InlineCode text={l} />
              </li>
            ))}
          </ol>
        </Section>
      )}

      {notesHtml && (
        <Section title="Notes">
          <div className="notes" dangerouslySetInnerHTML={{ __html: notesHtml }} />
        </Section>
      )}

      {day.tweets.length > 0 && (
        <Section title="Posted on X">
          <div className="space-y-4">
            {day.tweets.map((t) => (
              <TweetCard key={t.label} tweet={t} />
            ))}
          </div>
        </Section>
      )}

      <nav className="flex justify-between pt-6 font-mono text-[13px]">
        {prev ? (
          <Link href={`/day/${prev.day}`} className="hover:text-rust">
            ← Day {prev.day}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/day/${next.day}`} className="hover:text-rust">
            Day {next.day} →
          </Link>
        )}
      </nav>
    </article>
  );
}
