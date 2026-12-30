"use client";
import { useEffect, useState } from "react";
import { MonitorPlay, Play } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";
import SpotlightCard from "./SpotlightCard.jsx";
import { YOUTUBE_URL } from "../lib/site.js";

// 8 sparks flying outward at different angles
const SPARKS = [
  [-110, -70], [95, -95], [135, 30], [70, 120],
  [-45, 130], [-130, 45], [15, -125], [-15, 60],
];

export default function Watch() {
  const [phase, setPhase] = useState("idle"); // idle → launching → opened

  // anchor keeps its default navigation (opens the YouTube app / new tab),
  // we only fire the visual burst on top of it
  const onTap = () => {
    if (phase !== "idle") return;
    setPhase("launching");
  };

  useEffect(() => {
    if (phase === "launching") {
      const t1 = setTimeout(() => setPhase("opened"), 900);
      return () => clearTimeout(t1);
    }
    if (phase === "opened") {
      const t2 = setTimeout(() => setPhase("idle"), 1700);
      return () => clearTimeout(t2);
    }
    return undefined;
  }, [phase]);

  return (
    <section id="watch" className="relative py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <SectionHead
              no="07"
              kicker="BUILT IN PUBLIC BY KUSHAL"
              title={
                <>
                  Watch Vyom <span className="grad-text">get built.</span>
                </>
              }
              sub="Every part of the VYOM Jarvis AI assistant — the Android APK, the PC app, and the self-hosted cloud brain — is built in public by Kushal. Tap the tile to watch builds and demos on YouTube."
            />
            <Reveal delay={120}>
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-9 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#cc0000] via-[#ff1f1f] to-[#ff5e5e] px-7 py-4 text-base font-semibold text-white shadow-[0_0_50px_-12px_rgba(255,0,0,0.8)] transition-transform duration-300 hover:scale-[1.03]"
              >
                <MonitorPlay className="h-5 w-5" />
                Watch on YouTube
              </a>
              <p className="mt-4 font-mono text-[11px] text-white/40">
                by Kushal · builds · reveals · behind-the-scenes
              </p>
            </Reveal>
          </div>

          {/* tappable video card — the whole tile is the link */}
          <Reveal delay={180}>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onTap}
              aria-label="Open the Build with Kushal YouTube channel"
              className="group block cursor-pointer"
            >
              <SpotlightCard
                className={`glass relative overflow-hidden rounded-3xl border p-2 transition-transform duration-500 group-hover:scale-[1.01] ${
                  phase === "launching" ? "yt-glow-border" : ""
                }`}
              >
                <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-[calc(1.5rem-2px)] bg-gradient-to-br from-[#151530] via-[#1a0b2e] to-[#06121c]">
                  <div className="grid-lines absolute inset-0 opacity-70" />
                  <div className="absolute -left-16 top-0 h-48 w-48 rounded-full bg-violet-600/25 blur-[80px]" />
                  <div className="absolute -bottom-20 right-0 h-56 w-56 rounded-full bg-red-500/15 blur-[90px]" />

                  <span className="absolute left-4 top-4 z-10 rounded-full border border-red-400/30 bg-red-500/10 px-3 py-1 font-mono text-[10px] tracking-[0.25em] text-red-300">
                    {phase === "idle" && "YOUTUBE CHANNEL"}
                    {phase === "launching" && "OPENING YOUTUBE…"}
                    {phase === "opened" && "SEE YOU THERE ✓"}
                  </span>

                  {/* the YouTube tile */}
                  <span className="relative z-10 flex h-24 w-24 items-center justify-center">
                    {/* launch burst layers */}
                    {phase === "launching" && (
                      <>
                        <span className="yt-ring rounded-[1.4rem]" />
                        <span className="yt-ring rounded-[1.4rem]" style={{ animationDelay: "0.12s" }} />
                        <span className="yt-ring rounded-[1.4rem]" style={{ animationDelay: "0.24s" }} />
                        {SPARKS.map(([sx, sy], i) => (
                          <span
                            key={i}
                            className="yt-spark"
                            style={{ "--sx": `${sx}px`, "--sy": `${sy}px`, animationDelay: `${i * 0.04}s` }}
                          />
                        ))}
                      </>
                    )}

                    <span
                      className={`relative grid h-24 w-24 place-items-center rounded-[1.4rem] bg-gradient-to-br from-[#ff1f1f] to-[#b80000] ${
                        phase === "launching" ? "yt-pop" : "yt-idle"
                      }`}
                    >
                      <Play className="h-10 w-10 translate-x-[3px] text-white" fill="currentColor" />
                    </span>
                  </span>

                  <span className="absolute bottom-4 left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/50 px-4 py-1.5 font-mono text-[10px] tracking-[0.2em] text-white/70">
                    {phase === "launching" ? "· · ·" : "TAP THE TILE"}
                  </span>
                </div>
              </SpotlightCard>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
