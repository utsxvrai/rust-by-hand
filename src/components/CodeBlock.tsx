import { highlightRust } from "@/lib/render";

type Props = {
  file: string;
  label: string;
  code: string;
};

export async function CodeBlock({ file, label, code }: Props): Promise<React.JSX.Element> {
  const html = await highlightRust(code);
  return (
    <figure className="overflow-hidden rounded-xl border border-line bg-panel">
      <figcaption className="flex items-center justify-between gap-3 border-b border-line bg-panel-2 px-4 py-2 font-mono text-xs">
        <span className="flex items-center gap-2 truncate text-muted">
          <span className="flex gap-1.5" aria-hidden>
            <span className="size-2.5 rounded-full bg-err/70" />
            <span className="size-2.5 rounded-full bg-warn/70" />
            <span className="size-2.5 rounded-full bg-cargo/70" />
          </span>
          <span className="truncate">{file}</span>
        </span>
        <span className="shrink-0 rounded-full border border-rust/40 bg-rust/10 px-2 py-0.5 text-[11px] text-ember">
          {label}
        </span>
      </figcaption>
      <div className="code-block numbered" dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}
