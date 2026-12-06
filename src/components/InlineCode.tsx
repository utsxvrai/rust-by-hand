/** Renders `backtick` spans inside plain text as inline code. */
export function InlineCode({ text }: { text: string }): React.JSX.Element {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <span>
      {parts.map((part, i) =>
        part.startsWith("`") && part.endsWith("`") ? (
          <code
            key={i}
            className="rounded border border-line bg-panel-2 px-1.5 py-0.5 font-mono text-[0.85em] text-[#ffb38a]"
          >
            {part.slice(1, -1)}
          </code>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </span>
  );
}
