import { Brain, Globe, KeyRound, Laptop, Mic, MoveRight, Smartphone, Sparkles, Terminal } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";
import SpotlightCard from "./SpotlightCard.jsx";

function IconChip({ children }) {
  return (
    <div className="grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/25 to-transparent">
      {children}
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          no="03"
          kicker="SUPERPOWERS"
          title={
            <>
              Built <span className="grad-text">different.</span>
            </>
          }
          sub="Everything a dual-body AI agent should be — and nothing it shouldn't."
        />

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {/* 1 — shared memory (wide) */}
          <Reveal className="sm:col-span-2">
            <SpotlightCard className="glass h-full rounded-3xl p-7 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-6">
                <div className="max-w-md">
                  <IconChip>
                    <Brain className="h-5 w-5 text-violet-200" />
                  </IconChip>
                  <h3 className="mt-5 font-display text-lg font-bold">One memory, both bodies</h3>
                  <p className="mt-2 text-sm leading-relaxed text-mist">
                    Start a thread on your phone at breakfast, finish it on the PC at noon. Vyom keeps context,
                    files and mid-sentence thoughts in one shared brain.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="glass flex items-center gap-2 rounded-2xl px-4 py-2.5 font-mono text-[10px] text-white/70">
                    <Smartphone className="h-3.5 w-3.5 text-fuchsia-300" /> draft v1
                  </span>
                  <MoveRight className="h-4 w-4 text-fuchsia-300" />
                  <span className="glass flex items-center gap-2 rounded-2xl px-4 py-2.5 font-mono text-[10px] text-white/70">
                    <Laptop className="h-3.5 w-3.5 text-cyan-300" /> sent ✓
                  </span>
                  <MoveRight className="h-4 w-4 text-cyan-300" />
                  <span className="glass flex items-center gap-2 rounded-2xl px-4 py-2.5 font-mono text-[10px] text-white/70">
                    <Brain className="h-3.5 w-3.5 text-violet-300" /> memory
                  </span>
                </div>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 2 — voice-first */}
          <Reveal delay={80}>
            <SpotlightCard className="glass h-full rounded-3xl p-7">
              <IconChip>
                <Mic className="h-5 w-5 text-fuchsia-200" />
              </IconChip>
              <h3 className="mt-5 font-display text-lg font-bold">Voice-first pocket mode</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Talk, don't type. Hands-busy, eyes-free operation from the mobile body.
              </p>
              <div className="mt-6 flex h-14 items-center justify-center rounded-2xl border border-white/8 bg-black/30">
                <span className="eq" style={{ height: "26px" }}>
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 3 — streaming */}
          <Reveal delay={140}>
            <SpotlightCard className="glass h-full rounded-3xl p-7">
              <IconChip>
                <Sparkles className="h-5 w-5 text-cyan-200" />
              </IconChip>
              <h3 className="mt-5 font-display text-lg font-bold">Streaming answers</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                Tokens arrive as they are born — both bodies watch the same stream.
              </p>
              <p className="grad-text mt-6 font-mono text-[11px] leading-relaxed">
                streaming word by word, live on both screens…
              </p>
              <div className="dots mt-3">
                <span />
                <span />
                <span />
              </div>
            </SpotlightCard>
          </Reveal>

          {/* 4 — secret pairing */}
          <Reveal delay={200}>
            <SpotlightCard className="glass h-full rounded-3xl p-7">
              <IconChip>
                <KeyRound className="h-5 w-5 text-fuchsia-200" />
              </IconChip>
              <h3 className="mt-5 font-display text-lg font-bold">Secret-code pairing</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                One code binds both apps to your worker. Rotate it any time with a single command.
              </p>
              <p className="code-dots mt-6 font-mono text-2xl text-white/80">•••• •••• ••••</p>
              <p className="mt-2 font-mono text-[10px] text-white/40">wrangler secret put VYOM_SECRET_CODE</p>
            </SpotlightCard>
          </Reveal>

          {/* 5 — deploy */}
          <Reveal delay={260}>
            <SpotlightCard className="glass h-full rounded-3xl p-7">
              <IconChip>
                <Terminal className="h-5 w-5 text-violet-200" />
              </IconChip>
              <h3 className="mt-5 font-display text-lg font-bold">Five-command deploy</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                From zero to a global brain in five commands. No servers to babysit.
              </p>
              <p className="mt-6 font-mono text-[11px] text-white/60">
                $ wrangler deploy <span className="text-emerald-300">✓ 0.9s</span>
              </p>
            </SpotlightCard>
          </Reveal>

          {/* 6 — edge */}
          <Reveal delay={320}>
            <SpotlightCard className="glass h-full rounded-3xl p-7">
              <IconChip>
                <Globe className="h-5 w-5 text-cyan-200" />
              </IconChip>
              <h3 className="mt-5 font-display text-lg font-bold">Edge-everywhere</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                300+ cities, one address, always on. Your brain lives where your devices are.
              </p>
              <div className="relative mx-auto mt-6 grid h-16 w-16 place-items-center">
                <div className="spin absolute inset-0 rounded-full border border-dashed border-cyan-300/40" style={{ "--d": "12s" }} />
                <Globe className="h-6 w-6 text-cyan-200" />
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
