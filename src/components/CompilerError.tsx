import { InlineCode } from "@/components/InlineCode";
import type { CompilerErrorEntry } from "@/lib/content";

export function CompilerError({ entry }: { entry: CompilerErrorEntry }): React.JSX.Element {
  const lineNo = entry.line ? String(entry.line) : "";
  const pad = " ".repeat(Math.max(lineNo.length, 1));
  const caretStart = Math.max(entry.snippet.indexOf(entry.caret), 0);
  const carets = " ".repeat(caretStart) + "^".repeat(entry.caret.length);
  const location = [entry.file, entry.line].filter(Boolean).join(":");
  const label = `${entry.kind}${entry.code ? `[${entry.code}]` : ""}`;

  return (
    <div className="border-l-2 border-rust pl-4">
      <pre className="mb-2 overflow-x-auto rounded border border-line bg-paper-2 p-4 font-mono text-xs leading-relaxed">
        <span className="font-medium text-rust">{label}</span>: {entry.message}
        {location && `\n${pad}--> ${location}`}
        {`\n${pad} |\n${lineNo || pad} | ${entry.snippet}\n${pad} | `}
        <span className="font-medium text-rust">{carets}</span>
      </pre>
      <p className="text-sm leading-[22px] text-muted">
        <InlineCode text={entry.note} />
      </p>
    </div>
  );
}
