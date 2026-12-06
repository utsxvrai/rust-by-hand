import Link from "next/link";

const NAV = [
  { href: "/", label: "Days" },
  { href: "/problems", label: "Problems" },
  { href: "/resources", label: "Resources" },
] as const;

export function Header(): React.JSX.Element {
  return (
    <header className="border-b border-line">
      <nav className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="text-lg font-semibold tracking-tight hover:text-rust-ink">
          🦀 rust-by-hand
        </Link>
        <div className="flex items-center gap-4 font-mono text-[13px] text-warm sm:gap-6">
          {NAV.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </Link>
          ))}
          <a href="https://github.com/utsxvrai/rust-by-hand" className="hover:text-ink">
            GitHub
          </a>
        </div>
      </nav>
    </header>
  );
}
