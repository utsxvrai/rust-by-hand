import type { Metadata } from "next";
import Link from "next/link";
import { getAllProblems, leetcodeUrl } from "@/lib/content";

export const metadata: Metadata = { title: "Problems" };

export default function ProblemsPage(): React.JSX.Element {
  const problems = getAllProblems();

  return (
    <div className="pt-12 sm:pt-16">
      <p className="font-mono text-xs text-muted sm:text-sm">
        <span className="text-rust">$</span> cargo test -- --list
      </p>
      <h1 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">Problems solved</h1>
      <p className="mt-3 text-muted">
        {problems.length} LeetCode problems, all in Rust, all typed by hand.
      </p>

      <div className="mt-10 overflow-x-auto rounded-xl border border-line">
        <table className="w-full min-w-[520px] text-left text-sm">
          <thead className="bg-panel-2 font-mono text-xs text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">#</th>
              <th className="px-4 py-3 font-medium">problem</th>
              <th className="px-4 py-3 font-medium">difficulty</th>
              <th className="px-4 py-3 font-medium">versions</th>
              <th className="px-4 py-3 font-medium">day</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line bg-panel">
            {problems.map((p) => (
              <tr key={`${p.day}-${p.id}`} className="transition-colors hover:bg-panel-2">
                <td className="px-4 py-3 font-mono text-ember">{p.id}</td>
                <td className="px-4 py-3">
                  <a href={leetcodeUrl(p.slug)} className="hover:text-ember hover:underline">
                    {p.title} ↗
                  </a>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-cargo">{p.difficulty}</td>
                <td className="px-4 py-3 font-mono text-xs text-muted">{p.solutions.length}</td>
                <td className="px-4 py-3 font-mono text-xs">
                  <Link href={`/day/${p.day}`} className="text-muted hover:text-ember">
                    day {p.day} →
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
