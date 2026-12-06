@AGENTS.md

# rust-by-hand

Public learning journal: the owner learns Rust by writing every line by hand. Next.js 16 (Cache Components on), Tailwind v4, TS strict, double quotes.

## Hard rule
**Solutions in `content/days/**/*.rs` are written by the owner only.** Transcribe them exactly as written (screenshots or pasted code), including odd spacing and blank lines. Never "fix", reformat or write a solution. Notes and summaries can be drafted, but the owner reviews them.

## Adding a day
1. Create `content/days/day-NN/` (zero-padded, sequential: the test enforces no gaps)
2. Add the solution files: `<leetcode-id>-<short-name>.rs`, plus `-v2.rs` for rewrites
3. Write `index.md`. The frontmatter schema is in `src/lib/content.ts` (`frontmatterSchema`):
   - `read`: topics read that day; `sources`: `{ title, url }`
   - `problems`: `{ id, title, slug (from the LeetCode URL), difficulty, solutions: [{ file, label }] }`
   - `errors`: `{ code?: E0xxx, kind: error|warning|bug, message, file?, line?, snippet, caret (must be a substring of snippet), note }`
   - `learnings`: short bullets, backticks render as code
   - `tweets`: `{ label, url?, text }`; `text` is the fallback if the embed fails
   - Markdown body = free-form notes (rust code blocks are highlighted)
4. `npm test && npm run lint && npm run build`
5. Commit and push only when the owner asks. Vercel auto-deploys from `main`.

## Layout
- `src/lib/content.ts`: sync fs loader + zod validation (sync I/O, so pages prerender statically)
- `src/lib/render.ts`: shiki, markdown and tweet fetch, all `"use cache"`
- `src/app/day/[n]/page.tsx`: the day page; `src/components/CompilerError.tsx` renders rustc-style errors
