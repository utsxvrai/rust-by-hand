import { cacheLife } from "next/cache";
import { codeToHtml } from "shiki";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeShiki from "@shikijs/rehype";
import rehypeStringify from "rehype-stringify";
import { getTweet } from "react-tweet/api";
import type { Tweet } from "react-tweet/api";

const SHIKI_THEME = "vitesse-light";

export async function highlightRust(code: string): Promise<string> {
  "use cache";
  cacheLife("max");
  return codeToHtml(code, { lang: "rust", theme: SHIKI_THEME });
}

export async function renderMarkdown(markdown: string): Promise<string> {
  "use cache";
  cacheLife("max");
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeShiki, { theme: SHIKI_THEME })
    .use(rehypeStringify)
    .process(markdown);
  return String(file);
}

export async function fetchTweet(id: string): Promise<Tweet | null> {
  "use cache";
  cacheLife("hours");
  try {
    return (await getTweet(id)) ?? null;
  } catch {
    return null;
  }
}
