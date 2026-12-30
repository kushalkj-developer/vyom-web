import { KeyRound, Link2, Lock } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";
import SpotlightCard from "./SpotlightCard.jsx";
import Terminal from "./Terminal.jsx";

function PairRow() {
  return (
    <div className="mt-3 flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-3 font-mono text-sm tracking-[0.35em] text-white/85">
      •••• ••••
      <span className="ml-auto h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_2px_rgba(52,211,153,0.7)]" />
    </div>
  );
}

export default function Deploy() {
  return (
    <section id="deploy" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          no="05"
          kicker="SHIP IT"
          title={
            <>
              Deploy the <span className="grad-text">Cloudflare Worker brain</span> in 5 commands.
            </>
          }
          sub="How to deploy the Vyom backend for mobile-to-PC control: five commands and both bodies come alive — pair them with the secret, once, forever."
        />

        <div className="mt-16 grid items-start gap-8 lg:grid-cols-[1.15fr_1fr]">
          <Reveal>
            <Terminal />
          </Reveal>

          <Reveal delay={140}>
            <SpotlightCard className="glass h-full rounded-3xl p-7 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-fuchsia-500/30 to-violet-500/20 ring-1 ring-inset ring-white/10">
                  <KeyRound className="h-5 w-5 text-fuchsia-200" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold">Pair your bodies</h3>
                  <p className="mt-1 font-mono text-[10px] tracking-[0.25em] text-white/40">ONE CODE · TWO APPS</p>
                </div>
              </div>

              <ol className="steps mt-9 space-y-8">
                <li className="relative pl-14">
                  <span className="absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-violet-600 to-fuchsia-600 font-display text-sm font-bold">
                    1
                  </span>
                  <h4 className="font-semibold text-white/95">Open Vyom Mobile → Pair device</h4>
                  <p className="mt-1 text-sm text-mist">Type or paste your secret code.</p>
                  <PairRow />
                </li>
                <li className="relative pl-14">
                  <span className="absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-fuchsia-600 to-cyan-500 font-display text-sm font-bold">
                    2
                  </span>
                  <h4 className="font-semibold text-white/95">Enter the same code on Vyom PC</h4>
                  <p className="mt-1 text-sm text-mist">Identical secret — both point at your worker.</p>
                  <PairRow />
                </li>
                <li className="relative pl-14">
                  <span className="absolute left-0 top-0 grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 font-display text-sm font-bold">
                    3
                  </span>
                  <h4 className="font-semibold text-white/95">Done — both bodies share one brain</h4>
                  <div className="mt-3 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/5 px-4 py-2 font-mono text-[10px] tracking-[0.25em] text-emerald-300/90">
                    <Link2 className="h-3.5 w-3.5" />
                    MEMORY SYNC · ON
                  </div>
                </li>
              </ol>

              <p className="mt-8 flex items-start gap-2.5 border-t border-white/8 pt-5 text-xs leading-relaxed text-white/50">
                <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-fuchsia-300" />
                The secret authorizes your worker — pair once, and every message between the bodies routes through
                the brain you own.
              </p>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
