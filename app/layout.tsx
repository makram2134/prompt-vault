import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Prompt Vault — Your Personal Prompt Library",
  description:
    "A private, personal vault for your own AI video prompts. Search, save, favourite and copy — all stored in your browser.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <header className="sticky top-0 z-40">
          <div className="mx-auto max-w-6xl px-4 pt-4">
            <div className="glass shadow-neu-sm rounded-3xl px-5 py-3 flex items-center justify-between">
              <Link href="/" className="flex items-center gap-3">
                <span className="w-11 h-11 rounded-2xl flex items-center justify-center text-white text-lg font-bold shadow-neu-xs"
                  style={{ background: "linear-gradient(145deg,#c97a52,#a85a38)" }}>
                  PV
                </span>
                <span className="leading-tight">
                  <span className="block text-lg font-bold tracking-tight text-ink">My Prompt Vault</span>
                  <span className="block text-xs text-ink-faint tracking-wide">Your personal prompt library</span>
                </span>
              </Link>
              <nav className="flex items-center gap-2">
                <Link href="/" className="btn-neu px-4 py-2 text-sm font-semibold text-ink">
                  Library
                </Link>
                <Link href="/admin" className="btn-accent px-4 py-2 text-sm font-semibold">
                  Admin
                </Link>
              </nav>
            </div>
          </div>
        </header>

        <main className="mx-auto max-w-6xl px-4 pb-16">{children}</main>

        <footer className="pb-8 text-center">
          <p className="text-xs text-ink-faint">
            Your prompts stay in your browser (localStorage). Use Export in Admin regularly for backup.
          </p>
          <p className="text-xs text-ink-faint mt-1">My Prompt Vault — made for personal use.</p>
        </footer>
      </body>
    </html>
  );
}
