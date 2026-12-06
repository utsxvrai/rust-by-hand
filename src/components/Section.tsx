type Props = {
  index: number;
  title: string;
  children: React.ReactNode;
};

export function Section({ index, title, children }: Props): React.JSX.Element {
  return (
    <section className="mt-14">
      <h2 className="mb-5 font-mono text-sm font-bold tracking-wide text-muted">
        <span className="text-rust">{String(index).padStart(2, "0")}</span>
        <span className="mx-2 text-line">{"//"}</span>
        <span className="text-ink">{title}</span>
      </h2>
      {children}
    </section>
  );
}
