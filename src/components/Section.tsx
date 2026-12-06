type Props = {
  title: string;
  children: React.ReactNode;
};

export function Section({ title, children }: Props): React.JSX.Element {
  return (
    <section className="border-b border-line py-6">
      <h2 className="mb-4 text-lg font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}
