import { Brain, Laptop, Link2, Mic, Smartphone } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";
import SpotlightCard from "./SpotlightCard.jsx";

function Tag({ children }) {
  return (
    <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] text-white/55">
      {children}
    </span>
  );
}

function VyomAvatar() {
  return (
    <div className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-fuchsia-400 to-violet-600">
      <Brain className="h-3.5 w-3.5 text-white" />
    </div>
  );
}

export default function Duo() {
  return (
    <section id="duo" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          no="01"
          kicker="THE DUO"
          title={
            <>
              A <span className="grad-text">JARVIS</span> for Android & PC.
            </>
          }
          sub="Same name, same brain, different muscles. One Vyom rides in your pocket as an Android AI assistant; the other sits on your desk as your PC Jarvis — and they never miss a beat."
        />

        <div className="relative mt-16 grid gap-6 lg:grid-cols-2">
          {/* center synapse badge */}
          <div className="absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
            <div className="relative grid h-16 w-16 place-items-center rounded-full border border-white/15 bg-[#0b0b16]">
              <span className="absolute inset-0 animate-ping rounded-full border border-fuchsia-400/40 [animation-duration:2.6s]" />
              <Link2 className="h-6 w-6 text-fuchsia-300" />
            </div>
            <p className="mt-3 text-center font-mono text-[9px] leading-relaxed tracking-[0.3em] text-white/40">
              SHARED
              <br />
              MEMORY
            </p>
          </div>

          {/* VYOM — MOBILE */}
          <Reveal>
            <SpotlightCard className="glass group relative h-full rounded-3xl p-7 sm:p-9">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/30 to-fuchsia-500/20 ring-1 ring-inset ring-white/10">
                    <Smartphone className="h-6 w-6 text-fuchsia-200" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold">
                      VYOM <span className="text-white/40">/</span> MOBILE
                    </h3>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.25em] text-white/40">THE POCKET BODY</p>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] text-white/50">
                  APK · ANDROID 8+
                </span>
              </div>

              {/* phone mockup */}
              <div className="relative mx-auto mt-9 w-[228px]">
                <div className="rounded-[2.8rem] border border-white/15 bg-[#0a0a13]/95 p-2.5 shadow-[0_20px_80px_-20px_rgba(139,92,246,0.45)] transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="relative flex h-[300px] flex-col overflow-hidden rounded-[2.2rem] bg-gradient-to-b from-[#151522] to-[#0b0b12]">
                    <div className="absolute left-1/2 top-2.5 h-4 w-20 -translate-x-1/2 rounded-full border border-white/10 bg-black" />
                    <div className="flex items-center justify-between px-5 pt-5 font-mono text-[9px] text-white/50">
                      <span>9:41</span>
                      <span className="text-cyan-300/70">5G · edge</span>
                    </div>
                    <div className="flex flex-1 flex-col gap-2.5 px-4 py-3 text-[11px] leading-snug">
                      <div className="ml-auto max-w-[80%] rounded-2xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-3.5 py-2 text-white">
                        Hey Vyom — start the launch email
                      </div>
                      <div className="flex max-w-[85%] items-end gap-2">
                        <VyomAvatar />
                        <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2 text-white/85">
                          On it — saving to shared memory for your PC.
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <VyomAvatar />
                        <div className="dots rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                          <span />
                          <span />
                          <span />
                        </div>
                      </div>
                    </div>
                    <div className="mx-4 mb-4 flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 py-2 font-mono text-[10px] text-white/60">
                      <Mic className="h-3.5 w-3.5 text-fuchsia-300" />
                      <span className="eq">
                        <i />
                        <i />
                        <i />
                        <i />
                      </span>
                      hold to talk
                    </div>
                  </div>
                </div>
                <div className="mx-auto mt-1 h-8 w-3/4 rounded-[100%] bg-violet-500/10 blur-xl" />
              </div>

              <p className="mt-8 text-sm leading-relaxed text-mist">
                Voice-first and hands-free. Say <span className="text-white">&lsquo;Hey Vyom&rsquo;</span> on the
                move — the pocket body handles quick asks, dictation and reminders, then leaves the deep work to
                its sibling.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Tag>APK sideload</Tag>
                <Tag>Wake word</Tag>
                <Tag>Hands-free</Tag>
                <Tag>Offline basics</Tag>
              </div>
            </SpotlightCard>
          </Reveal>

          {/* VYOM — PC */}
          <Reveal delay={120}>
            <SpotlightCard className="glass group relative h-full rounded-3xl p-7 sm:p-9">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-500/30 to-violet-500/20 ring-1 ring-inset ring-white/10">
                    <Laptop className="h-6 w-6 text-cyan-200" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold">
                      VYOM <span className="text-white/40">/</span> PC
                    </h3>
                    <p className="mt-1 font-mono text-[10px] tracking-[0.25em] text-white/40">THE DESK BODY</p>
                  </div>
                </div>
                <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] text-white/50">
                  WIN · MACOS · LINUX
                </span>
              </div>

              {/* laptop mockup */}
              <div className="relative mx-auto mt-9 w-full max-w-[360px]">
                <div className="rounded-2xl border border-white/15 bg-[#0a0a13]/95 p-2 shadow-[0_20px_80px_-20px_rgba(34,211,238,0.4)] transition-transform duration-500 group-hover:-translate-y-2">
                  <div className="overflow-hidden rounded-xl border border-white/10">
                    <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-3 py-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-amber-300/70" />
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                      <span className="ml-3 font-mono text-[10px] text-white/40">vyom — session</span>
                    </div>
                    <div className="min-h-[190px] space-y-2 p-4 font-mono text-[11px] leading-relaxed">
                      <p>
                        <span className="text-fuchsia-300">vyom@pc</span>
                        <span className="text-white/40">:~$</span> <span className="text-white/90">vyom</span>
                      </p>
                      <p className="text-cyan-300/85">→ session restored from mobile · 2s ago</p>
                      <p className="text-white/55">context: launch email · draft 3 · 412 words</p>
                      <p className="text-white/55">handoff complete ✓ both bodies in sync</p>
                      <p>
                        <span className="text-fuchsia-300">vyom@pc</span>
                        <span className="text-white/40">:~$</span> <span className="caret" />
                      </p>
                    </div>
                  </div>
                </div>
                <div className="mx-auto mt-1 h-2.5 w-[88%] rounded-b-2xl rounded-t-sm border-x border-b border-white/10 bg-white/[0.06]" />
              </div>

              <p className="mt-8 text-sm leading-relaxed text-mist">
                Keyboard-first and built for deep work. Streams answers, keeps huge context on the big screen,
                and remembers everything your mobile Vyom said — because it was there.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Tag>Global hotkeys</Tag>
                <Tag>Streaming replies</Tag>
                <Tag>Multi-window</Tag>
                <Tag>Big context</Tag>
              </div>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
