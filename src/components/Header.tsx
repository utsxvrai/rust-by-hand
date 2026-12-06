import Link from "next/link";

const NAV = [
  { href: "/", label: "days" },
  { href: "/problems", label: "problems" },
  { href: "/resources", label: "resources" },
] as const;

export function Header(): React.JSX.Element {
  return (
    <header className="sticky top-0 z-20 border-b border-line/60 bg-bg/80 backdrop-blur">
      <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <Link href="/" className="group flex items-center gap-2 font-mono text-sm font-bold">
          <span className="text-xl transition-transform group-hover:-rotate-12">🦀</span>
          <span>
            rust<span className="text-rust">-by-</span>hand
          </span>
          <span className="gear text-xs text-rust/70" aria-hidden>
            ⚙
          </span>
        </Link>
        <nav className="flex items-center gap-1 font-mono text-xs sm:gap-2 sm:text-sm">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1 text-muted transition-colors hover:bg-panel-2 hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://github.com/utsxvrai/rust-by-hand"
            className="rounded-md px-2 py-1 text-muted transition-colors hover:bg-panel-2 hover:text-ink"
          >
            src
          </a>
        </nav>
      </div>
    </header>
  );
}
