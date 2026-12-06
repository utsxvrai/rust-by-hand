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
    <html lang="en" className={`${inter.variable} ${jetbrains.variable} dark h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="mx-auto w-full max-w-4xl flex-1 px-5 pb-24 sm:px-8">{children}</main>
        <footer className="border-t border-line/60 py-8 text-center font-mono text-xs text-muted">
          <p>
            <span className="text-cargo">Finished</span> every solution on this site typed by hand ·{" "}
            <a className="text-ember hover:underline" href="https://x.com/utsxvrai">
              @utsxvrai
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
