import { ArrowRight, Brain, Globe, Laptop, Mic, RefreshCw, Smartphone, Terminal } from "lucide-react";
import AuroraBlobs from "./AuroraBlobs.jsx";
import Magnetic from "./Magnetic.jsx";
import Particles from "./Particles.jsx";
import Reveal from "./Reveal.jsx";

const STATS = [
  ["2", "AI bodies"],
  ["1", "shared brain"],
  ["1", "secret code"],
  ["300+", "edge cities"],
];

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 lg:pt-36">
      {/* background stack */}
      <div className="absolute inset-0">
        <Particles />
        <div className="grid-lines absolute inset-0" />
        <AuroraBlobs />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#050509]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
        {/* copy */}
        <div>
          <Reveal>
            <span className="glass inline-flex items-center gap-2.5 rounded-full px-4 py-2 font-mono text-[11px] tracking-[0.22em] text-white/70">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fuchsia-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-fuchsia-400" />
              </span>
              JARVIS AI ASSISTANT BY KUSHAL · LIVE
            </span>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-8 font-display text-[clamp(2.6rem,6.4vw,5.4rem)] font-black uppercase leading-[0.98] tracking-tight">
              <span className="block text-white/95">Meet VYOM —</span>
              <span className="grad-text block">your personal JARVIS.</span>
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-mist sm:text-lg">
              Created by <span className="text-white">Kushal</span>, VYOM is a free, open-source Jarvis AI
              assistant and personal AI agent with two bodies — one on your{" "}
              <span className="text-white">Android phone</span>, the other on your{" "}
              <span className="text-white">PC</span>. A single self-hosted AI brain keeps both in sync — use
              voice commands on mobile to control your PC remotely, and pair both devices with one secret code.
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <a
                  href="#downloads"
                  className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-7 py-4 text-base font-semibold text-white shadow-[0_0_50px_-12px_rgba(217,70,239,0.7)] transition-transform duration-300 hover:scale-[1.03]"
                >
                  <Smartphone className="h-5 w-5" />
                  Get Vyom Mobile
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Magnetic>
              <Magnetic strength={0.16}>
                <a
                  href="#deploy"
                  className="glass inline-flex items-center gap-3 rounded-full px-7 py-4 text-base font-semibold text-white/90 transition-colors duration-300 hover:border-fuchsia-400/40 hover:text-white"
                >
                  <Terminal className="h-5 w-5 text-fuchsia-300" />
                  Deploy the Brain
                </a>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
              {STATS.map(([n, l]) => (
                <div key={l}>
                  <p className="grad-text font-display text-3xl font-bold sm:text-4xl">{n}</p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">{l}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* orbit visual */}
        <Reveal delay={200}>
          <div className="relative mx-auto aspect-square w-full max-w-[430px]">
            {/* outer ring — laptop body */}
            <div className="ring spin inset-[6px]" style={{ "--d": "44s" }}>
              <div className="absolute left-1/2 top-[-23px] -translate-x-1/2">
                <div className="spin-rev w-fit" style={{ "--d": "44s" }}>
                  <div className="glass flex h-11 w-11 items-center justify-center rounded-2xl border-fuchsia-300/25 shadow-[0_0_30px_-6px_rgba(217,70,239,0.6)]">
                    <Laptop className="h-5 w-5 text-fuchsia-200" />
                  </div>
                </div>
              </div>
              <span className="absolute bottom-[-4px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-cyan-300 shadow-[0_0_12px_2px_rgba(34,211,238,0.8)]" />
            </div>

            {/* inner ring — phone body */}
            <div className="ring spin-rev inset-[62px]" style={{ "--d": "26s" }}>
              <div className="absolute left-1/2 top-[-23px] -translate-x-1/2">
                <div className="spin w-fit" style={{ "--d": "26s" }}>
                  <div className="glass flex h-11 w-11 items-center justify-center rounded-2xl border-violet-300/25 shadow-[0_0_30px_-6px_rgba(139,92,246,0.6)]">
                    <Smartphone className="h-5 w-5 text-violet-200" />
                  </div>
                </div>
              </div>
              <span className="absolute bottom-[-4px] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-fuchsia-400 shadow-[0_0_12px_2px_rgba(217,70,239,0.8)]" />
            </div>

            {/* the core */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
              <div className="relative grid h-40 w-40 place-items-center">
                <div className="absolute -inset-9 rounded-full bg-fuchsia-500/25 blur-3xl" />
                <div className="spin-rev absolute -inset-2 rounded-full border border-dashed border-white/20" style={{ "--d": "14s" }} />
                <div className="absolute inset-2 rounded-full bg-gradient-to-br from-fuchsia-300 via-violet-600 to-cyan-500 opacity-95 shadow-[0_0_70px_-10px_rgba(139,92,246,0.9)]" />
                <Brain className="relative h-9 w-9 text-white" />
              </div>
              <p className="mt-6 font-mono text-[10px] tracking-[0.45em] text-white/55">VYOM CORE</p>
              <p className="mt-1.5 font-mono text-[9px] tracking-[0.3em] text-white/30">CLOUDFLARE WORKERS</p>
            </div>

            {/* floating chips */}
            <div className="floaty glass absolute -left-3 top-[15%] hidden items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[10px] text-white/70 md:flex lg:-left-12">
              <Mic className="h-3.5 w-3.5 text-fuchsia-300" />
              wake word: &lsquo;Hey Vyom&rsquo;
            </div>
            <div
              className="floaty glass absolute -right-3 top-[40%] hidden items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[10px] text-white/70 md:flex lg:-right-10"
              style={{ animationDelay: "1.4s" }}
            >
              <RefreshCw className="h-3.5 w-3.5 text-cyan-300" />
              sync · 2s ago
            </div>
            <div
              className="floaty glass absolute -bottom-2 left-[4%] hidden items-center gap-2 rounded-full px-3.5 py-2 font-mono text-[10px] text-white/70 md:flex"
              style={{ animationDelay: "2.7s" }}
            >
              <Globe className="h-3.5 w-3.5 text-violet-300" />
              edge · 300+ cities
            </div>

            {/* outlined watermark */}
            <span
              className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 select-none font-display text-[92px] font-black uppercase leading-none text-transparent"
              style={{ WebkitTextStroke: "1px rgba(255,255,255,0.07)" }}
            >
              Vyom
            </span>
          </div>
        </Reveal>
      </div>

      {/* scroll cue */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex">
        <div className="h-9 w-5 rounded-full border border-white/25 p-1.5">
          <div className="mx-auto h-2 w-1 animate-bounce rounded-full bg-fuchsia-300" />
        </div>
        <span className="font-mono text-[9px] tracking-[0.3em] text-white/35">SCROLL</span>
      </div>
    </section>
  );
}
