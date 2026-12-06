import type { Metadata } from "next";
import Link from "next/link";
import { getAllProblems, leetcodeUrl } from "@/lib/content";

export const metadata: Metadata = { title: "Problems" };

export default function ProblemsPage(): React.JSX.Element {
  const problems = getAllProblems();

  return (
    <>
      <header className="border-b border-line pt-10 pb-6">
        <h1 className="text-[26px] leading-[34px] font-semibold tracking-tight sm:text-[32px] sm:leading-10">
          Problems
        </h1>
        <p className="mt-2 text-lg leading-[30px] text-muted">
          {problems.length} LeetCode problems, all in Rust, all typed by hand.
        </p>
      </header>

      <ul>
        {problems.map((p) => (
          <li
            key={`${p.day}-${p.id}`}
            className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line py-4"
          >
            <a href={leetcodeUrl(p.slug)} className="hover:text-rust">
              <span className="font-mono text-[13px] text-muted">{p.id}.</span> {p.title} ↗
            </a>
            <span className="flex items-center gap-3 font-mono text-[11px] text-muted">
              <span>{p.difficulty}</span>
              <Link href={`/day/${p.day}`} className="text-rust-ink hover:text-ink">
                Day {p.day}
              </Link>
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
