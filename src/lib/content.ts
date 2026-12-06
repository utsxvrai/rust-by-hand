import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

export const DAYS_DIR = path.join(process.cwd(), "content", "days");

const sourceSchema = z.object({
  title: z.string().min(1),
  url: z.url(),
});

const solutionSchema = z.object({
  file: z.string().regex(/\.rs$/, "solution files must be .rs"),
  label: z.string().min(1),
});

const problemSchema = z.object({
  id: z.number().int().positive(),
  title: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/, "use the slug from the LeetCode URL"),
  difficulty: z.enum(["easy", "medium", "hard"]),
  solutions: z.array(solutionSchema).min(1),
});

const errorSchema = z.object({
  code: z.string().regex(/^E\d{4}$/).optional(),
  kind: z.enum(["error", "warning", "bug"]),
  message: z.string().min(1),
  file: z.string().optional(),
  line: z.number().int().positive().optional(),
  snippet: z.string().min(1),
  caret: z.string().min(1),
  note: z.string().min(1),
});

const tweetSchema = z.object({
  label: z.string().min(1),
  url: z.url().optional(),
  text: z.string().min(1),
});

export const frontmatterSchema = z.object({
  day: z.number().int().positive(),
  date: z.iso.date(),
  title: z.string().min(1),
  summary: z.string().min(1),
  read: z.array(z.string().min(1)),
  sources: z.array(sourceSchema),
  problems: z.array(problemSchema),
  errors: z.array(errorSchema),
  learnings: z.array(z.string().min(1)),
  tweets: z.array(tweetSchema),
});

export type Frontmatter = z.infer<typeof frontmatterSchema>;
export type Problem = z.infer<typeof problemSchema>;
export type CompilerErrorEntry = z.infer<typeof errorSchema>;
export type Tweet = z.infer<typeof tweetSchema>;
export type Source = z.infer<typeof sourceSchema>;

export type SolutionFile = {
  file: string;
  label: string;
  code: string;
};

export type Day = Frontmatter & {
  dir: string;
  body: string;
  solutions: Record<number, SolutionFile[]>;
};

export function leetcodeUrl(slug: string): string {
  return `https://leetcode.com/problems/${slug}/`;
}

export function tweetId(url: string): string | undefined {
  return url.match(/status\/(\d+)/)?.[1];
}

function loadDay(dir: string): Day {
  const fullDir = path.join(DAYS_DIR, dir);
  const raw = fs.readFileSync(path.join(fullDir, "index.md"), "utf-8");
  const { data, content } = matter(raw);

  const parsed = frontmatterSchema.safeParse(data);
  if (!parsed.success) {
    throw new Error(`Invalid frontmatter in content/days/${dir}/index.md:\n${z.prettifyError(parsed.error)}`);
  }

  const solutions: Record<number, SolutionFile[]> = {};
  for (const problem of parsed.data.problems) {
    solutions[problem.id] = problem.solutions.map((s) => {
      const filePath = path.join(fullDir, s.file);
      if (!fs.existsSync(filePath)) {
        throw new Error(`content/days/${dir}: solution file "${s.file}" not found`);
      }
      return { ...s, code: fs.readFileSync(filePath, "utf-8").trimEnd() };
    });
  }

  return { ...parsed.data, dir, body: content.trim(), solutions };
}

export function getAllDays(): Day[] {
  return fs
    .readdirSync(DAYS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && /^day-\d+$/.test(entry.name))
    .map((entry) => loadDay(entry.name))
    .sort((a, b) => a.day - b.day);
}

export function getDay(n: number): Day | undefined {
  return getAllDays().find((d) => d.day === n);
}

export type ProblemWithDay = Problem & { day: number };

export function getAllProblems(): ProblemWithDay[] {
  return getAllDays().flatMap((d) => d.problems.map((p) => ({ ...p, day: d.day })));
}

export function getAllSources(): (Source & { days: number[] })[] {
  const byUrl = new Map<string, Source & { days: number[] }>();
  for (const d of getAllDays()) {
    for (const s of d.sources) {
      const existing = byUrl.get(s.url);
      if (existing) existing.days.push(d.day);
      else byUrl.set(s.url, { ...s, days: [d.day] });
    }
  }
  return [...byUrl.values()];
}

export function getStats(): { days: number; problems: number; errors: number; lines: number } {
  const days = getAllDays();
  const problemIds = new Set(days.flatMap((d) => d.problems.map((p) => p.id)));
  const lines = days
    .flatMap((d) => Object.values(d.solutions).flat())
    .reduce((sum, s) => sum + s.code.split("\n").filter((l) => l.trim() !== "").length, 0);
  return {
    days: days.length,
    problems: problemIds.size,
    errors: days.reduce((sum, d) => sum + d.errors.length, 0),
    lines,
  };
}
