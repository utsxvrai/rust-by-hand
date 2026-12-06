import { InlineCode } from "@/components/InlineCode";
import type { CompilerErrorEntry } from "@/lib/content";

const KIND_STYLE: Record<CompilerErrorEntry["kind"], { label: string; color: string }> = {
  error: { label: "error", color: "text-err" },
  warning: { label: "warning", color: "text-warn" },
  bug: { label: "bug", color: "text-ember" },
};

export function CompilerError({ entry }: { entry: CompilerErrorEntry }): React.JSX.Element {
  const { label, color } = KIND_STYLE[entry.kind];
  const lineNo = entry.line ? String(entry.line) : "";
  const pad = " ".repeat(Math.max(lineNo.length, 1));
  const caretStart = Math.max(entry.snippet.indexOf(entry.caret), 0);
  const carets = " ".repeat(caretStart) + "^".repeat(entry.caret.length);
  const location = [entry.file, entry.line].filter(Boolean).join(":");

  return (
    <div className="overflow-hidden rounded-xl border border-line bg-panel">
      <pre className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed sm:p-5">
        <span className={`font-bold ${color}`}>
          {label}
          {entry.code ? `[${entry.code}]` : ""}
        </span>
        <span className="font-bold text-ink">: {entry.message}</span>
        {"\n"}
        {location && (
          <>
            <span className="text-gutter">{pad}--&gt; </span>
            <span className="text-muted">{location}</span>
            {"\n"}
          </>
        )}
        <span className="text-gutter">{pad} |</span>
        {"\n"}
        <span className="text-gutter">
          {lineNo || pad} |{" "}
        </span>
        <span className="text-ink">{entry.snippet}</span>
        {"\n"}
        <span className="text-gutter">{pad} | </span>
        <span className={`font-bold ${color}`}>{carets}</span>
        {"\n"}
        <span className="text-gutter">{pad} |</span>
      </pre>
      <div className="flex gap-2 px-4 pb-4 font-mono text-[13px] leading-relaxed sm:px-5 sm:pb-5">
        <span className="shrink-0 whitespace-pre text-gutter">{pad} =</span>
        <p>
          <span className="font-bold text-ink">note:</span>{" "}
          <span className="font-sans text-sm text-ink/85">
            <InlineCode text={entry.note} />
          </span>
        </p>
      </div>
    </div>
  );
}
