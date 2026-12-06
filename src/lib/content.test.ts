import { describe, expect, it } from "vitest";
import { getAllDays, getStats, tweetId } from "./content";

describe("content/days", () => {
  const days = getAllDays();

  it("loads at least one day and every day validates", () => {
    expect(days.length).toBeGreaterThan(0);
  });

  it("days are numbered 1..n with no gaps and folder names match", () => {
    days.forEach((d, i) => {
      expect(d.day).toBe(i + 1);
      expect(d.dir).toBe(`day-${String(d.day).padStart(2, "0")}`);
    });
  });

  it("every solution file has code", () => {
    for (const d of days) {
      for (const p of d.problems) {
        for (const s of d.solutions[p.id] ?? []) {
          expect(s.code.length, `${d.dir}/${s.file}`).toBeGreaterThan(0);
        }
      }
    }
  });

  it("every compiler error caret appears in its snippet", () => {
    for (const d of days) {
      for (const e of d.errors) {
        expect(e.snippet.includes(e.caret), `${d.dir}: "${e.caret}" not in "${e.snippet}"`).toBe(true);
      }
    }
  });

  it("every error that names a file points at one of that day's solutions", () => {
    for (const d of days) {
      const files = new Set(d.problems.flatMap((p) => p.solutions.map((s) => s.file)));
      for (const e of d.errors) {
        if (e.file) expect(files.has(e.file), `${d.dir}: ${e.file}`).toBe(true);
      }
    }
  });

  it("stats add up", () => {
    const stats = getStats();
    expect(stats.days).toBe(days.length);
    expect(stats.lines).toBeGreaterThan(0);
  });
});

describe("tweetId", () => {
  it("extracts the id from x.com and twitter.com urls", () => {
    expect(tweetId("https://x.com/utsxvrai/status/1234567890")).toBe("1234567890");
    expect(tweetId("https://twitter.com/a/status/42?s=20")).toBe("42");
    expect(tweetId("https://x.com/utsxvrai")).toBeUndefined();
  });
});
