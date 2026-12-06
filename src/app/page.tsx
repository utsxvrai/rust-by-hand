import { DayCard } from "@/components/DayCard";
import { TweetCard } from "@/components/TweetCard";
import { getAllDays, getStats } from "@/lib/content";

export default function Home(): React.JSX.Element {
  const days = getAllDays();
  const stats = getStats();
  const latestWithTweet = [...days].reverse().find((d) => d.tweets.length > 0);

  const STAT_ITEMS = [
    { value: stats.days, label: "days" },
    { value: stats.problems, label: "problems solved" },
    { value: stats.errors, label: "compiler errors survived" },
    { value: stats.lines, label: "lines typed by hand" },
  ];

  return (
    <>
      <section className="rust-grid -mx-5 mt-0 border-b border-line/60 px-5 pt-14 pb-12 sm:-mx-8 sm:px-8 sm:pt-20">
        <div className="font-mono text-xs leading-relaxed text-muted sm:text-sm">
          <p>
            <span className="text-rust">$</span> cargo new rust-by-hand
          </p>
          <p>
            <span className="font-bold text-cargo">{"     Created"}</span> binary (application) `rust-by-hand`
            package
          </p>
        </div>
        <h1 className="mt-8 text-4xl leading-[1.05] font-black tracking-tight sm:text-6xl">
          Learning Rust
          <br />
          <span className="bg-gradient-to-r from-rust via-ember to-[#ffb38a] bg-clip-text text-transparent">
            by hand.
          </span>
        </h1>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
          AI writes most of the code around me now. I want to actually know how. So I&apos;m learning Rust from
          zero, typing every line myself: no autocomplete, no copy-paste. Just me and the compiler.
        </p>

        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
          {STAT_ITEMS.map((s) => (
            <div key={s.label} className="bg-panel px-4 py-4">
              <dt className="font-mono text-[11px] text-muted uppercase">{s.label}</dt>
              <dd className="mt-1 font-mono text-3xl font-bold text-ember">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-14">
        <h2 className="mb-5 font-mono text-sm font-bold text-muted">
          <span className="text-rust">$</span> ls days/
        </h2>
        <div className="grid gap-4">
          {[...days].reverse().map((d) => (
            <DayCard key={d.day} day={d} />
          ))}
        </div>
      </section>

      {latestWithTweet && (
        <section className="mt-14">
          <h2 className="mb-5 font-mono text-sm font-bold text-muted">
            <span className="text-rust">$</span> tail -f x.com/utsxvrai
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {latestWithTweet.tweets.map((t) => (
              <TweetCard key={t.label} tweet={t} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
