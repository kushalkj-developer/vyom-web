"use client";
import { useEffect, useState } from "react";
import { ArrowUpRight, Brain, Menu, X } from "lucide-react";

const LINKS = [
  ["The Duo", "#duo"],
  ["The Brain", "#cloud"],
  ["Powers", "#features"],
  ["Downloads", "#downloads"],
  ["Deploy", "#deploy"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", on, { passive: true });
    on();
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <div
        className={`w-full max-w-6xl rounded-2xl border transition-all duration-500 ${
          scrolled
            ? "border-white/10 bg-[#07070d]/80 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.8)] backdrop-blur-xl"
            : "border-white/5 bg-white/[0.02] backdrop-blur-md"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 sm:px-6">
          <a href="#top" className="flex items-center gap-3">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-400 via-violet-600 to-cyan-500 shadow-[0_0_25px_-4px_rgba(217,70,239,0.8)]">
              <Brain className="h-4 w-4 text-white" />
            </span>
            <span className="font-display text-lg font-bold tracking-[0.08em]">VYOM</span>
          </a>

          <nav className="hidden items-center gap-7 font-mono text-[11px] tracking-[0.18em] text-white/55 lg:flex">
            {LINKS.map(([label, href]) => (
              <a key={href} href={href} className="transition-colors hover:text-white">
                {label.toUpperCase()}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#downloads"
              className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold transition-transform hover:scale-105 sm:inline-flex"
            >
              Get Vyom <ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label="Toggle menu"
              className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="border-t border-white/8 px-6 py-4 lg:hidden">
            <div className="flex flex-col gap-4 font-mono text-xs tracking-[0.18em] text-white/70">
              {LINKS.map(([label, href]) => (
                <a key={href} href={href} onClick={() => setOpen(false)} className="py-1">
                  {label.toUpperCase()}
                </a>
              ))}
              <a
                href="#downloads"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 py-2.5 text-center font-sans text-sm font-semibold text-white"
              >
                Get Vyom
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
