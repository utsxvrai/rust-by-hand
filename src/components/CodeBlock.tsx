import { highlightRust } from "@/lib/render";

type Props = {
  file: string;
  label: string;
  code: string;
};

export async function CodeBlock({ file, label, code }: Props): Promise<React.JSX.Element> {
  const html = await highlightRust(code);
  return (
    <figure className="overflow-hidden rounded border border-line bg-code">
      <figcaption className="flex items-center justify-between gap-3 border-b border-line bg-paper-2 px-4 py-2 font-mono text-[11px] text-muted">
        <span className="truncate">{file}</span>
        <span className="shrink-0">{label}</span>
      </figcaption>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </figure>
  );
}
