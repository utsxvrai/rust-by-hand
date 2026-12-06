import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Header } from "@/components/Header";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "rust-by-hand 🦀",
    template: "%s · rust-by-hand",
  },
  description:
    "Learning Rust from zero by writing every line by hand. No AI autocomplete, no copy-paste. Daily log of what I read, solved, broke and learned.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable} light h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="mx-auto w-full max-w-2xl flex-1 px-6 pb-12">{children}</main>
        <footer className="border-t border-line">
          <p className="mx-auto max-w-2xl px-6 py-6 font-mono text-xs text-warm">
            Every solution on this site typed by hand ·{" "}
            <a className="text-rust-ink hover:text-ink" href="https://x.com/utsxvrai">
              @utsxvrai
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
