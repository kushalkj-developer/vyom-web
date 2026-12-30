"use client";
import { useState } from "react";
import { Brain, FolderGit2, MonitorPlay } from "lucide-react";
import { GITHUB_URL, YOUTUBE_URL } from "../lib/site.js";
import PrivacyModal from "./PrivacyModal.jsx";

const COLS = [
  {
    title: "PRODUCT",
    links: [
      ["Vyom Mobile (APK)", "#downloads"],
      ["Vyom PC", "#downloads"],
      ["Backend source", "#deploy"],
      ["The duo", "#duo"],
    ],
  },
  {
    title: "SHIP IT",
    links: [
      ["Deploy guide", "#deploy"],
      ["Pairing & secrets", "#deploy"],
      ["Superpowers", "#features"],
      ["FAQ", "#faq"],
    ],
  },
];

const SOCIALS = [
  [FolderGit2, "GitHub", GITHUB_URL],
  [MonitorPlay, "YouTube", YOUTUBE_URL],
];

export default function Footer() {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="relative border-t border-white/8 pt-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr_auto]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-400 via-violet-600 to-cyan-500 shadow-[0_0_25px_-4px_rgba(217,70,239,0.8)]">
                <Brain className="h-4 w-4 text-white" />
              </span>
              <span className="font-display text-lg font-bold tracking-[0.08em]">VYOM</span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">
              One soul. Two bodies. A free Jarvis AI assistant for Android and PC — created by{" "}
              <span className="text-white">Kushal</span>.
            </p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 font-mono text-[10px] text-white/50">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              EDGE STATUS · NOMINAL
            </span>
          </div>

          {COLS.map(({ title, links }) => (
            <div key={title}>
              <h5 className="font-mono text-[11px] tracking-[0.3em] text-white/40">{title}</h5>
              <ul className="mt-5 space-y-3 text-sm">
                {links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="text-mist transition-colors hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h5 className="font-mono text-[11px] tracking-[0.3em] text-white/40">COMMUNITY</h5>
            <div className="mt-5 flex gap-3">
              {SOCIALS.map(([Icon, label, href]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 text-white/60 transition-colors hover:border-fuchsia-400/40 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 py-7 font-mono text-[11px] text-white/35">
          <span>© 2026 VYOM BY KUSHAL — ONE SOUL. TWO BODIES.</span>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="transition-colors hover:text-white"
            >
              PRIVACY
            </button>
          </div>
        </div>
      </div>

      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />

      <div aria-hidden="true" className="select-none overflow-hidden">
        <p
          className="translate-y-[18%] text-center font-display text-[19vw] font-black uppercase leading-none tracking-tight text-transparent"
          style={{ WebkitTextStroke: "1px rgba(255,255,255,0.05)" }}
        >
          VYOM
        </p>
      </div>
    </footer>
  );
}
