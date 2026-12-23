import type { Metadata } from "next";
import { Schibsted_Grotesk, Spline_Sans_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--font-schibsted" });
const mono = Spline_Sans_Mono({ subsets: ["latin"], variable: "--font-spline-mono" });

export const metadata: Metadata = {
  title: "AutoML: find the model that fits your CSV",
  description: "Upload a CSV, train several machine learning models and compare them side by side.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-panel focus:p-3">
          Skip to content
        </a>
        <header className="border-b border-line">
          <nav className="wrap flex h-16 items-center justify-between">
            <Link href="/" className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
              <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" className="fill-accent">
                <rect x="1" y="2" width="18" height="4" rx="1" />
                <rect x="1" y="8" width="13" height="4" rx="1" opacity=".65" />
                <rect x="1" y="14" width="8" height="4" rx="1" opacity=".4" />
              </svg>
              AutoML
            </Link>
            <Link href="/train" className="btn btn-quiet">Open workspace</Link>
          </nav>
        </header>
        <main id="main" className="flex-1">{children}</main>
        <footer className="border-t border-line py-6 text-sm text-muted">
          <p className="wrap">AutoML. Train and compare models from a CSV file.</p>
        </footer>
      </body>
    </html>
  );
}
