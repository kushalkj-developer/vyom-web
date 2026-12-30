import { Download, FolderGit2, Laptop, Smartphone } from "lucide-react";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";
import SpotlightCard from "./SpotlightCard.jsx";

function Meta({ children }) {
  return (
    <span className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] text-white/50">
      {children}
    </span>
  );
}

export default function Downloads() {
  return (
    <section id="downloads" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          no="04"
          kicker="ARTIFACTS"
          title={
            <>
              Take Vyom <span className="grad-text">home.</span>
            </>
          }
          sub="One project, three artifacts — the Android Jarvis APK, the PC app, and the full backend source."
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {/* mobile */}
          <Reveal>
            <SpotlightCard className="glass group flex h-full flex-col rounded-3xl p-7 transition-colors duration-300 hover:border-fuchsia-400/30">
              <div className="flex items-center justify-between">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/30 to-fuchsia-500/20 ring-1 ring-inset ring-white/10">
                  <Smartphone className="h-7 w-7 text-fuchsia-200" />
                </div>
                <span className="font-mono text-[10px] tracking-[0.25em] text-white/35">v1.0.0</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold">Vyom Mobile</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                The pocket body. Voice-first, wake-word ready — install straight from the APK.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Meta>ANDROID 8+</Meta>
                <Meta>APK · ~38 MB</Meta>
              </div>
              <button
                type="button"
                className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 py-3.5 font-semibold transition-transform duration-300 group-hover:scale-[1.02]"
              >
                <Download className="h-4 w-4" />
                Download APK
              </button>
            </SpotlightCard>
          </Reveal>

          {/* pc */}
          <Reveal delay={110}>
            <SpotlightCard className="glass group flex h-full flex-col rounded-3xl p-7 transition-colors duration-300 hover:border-cyan-300/30">
              <div className="flex items-center justify-between">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-cyan-500/30 to-violet-500/20 ring-1 ring-inset ring-white/10">
                  <Laptop className="h-7 w-7 text-cyan-200" />
                </div>
                <span className="font-mono text-[10px] tracking-[0.25em] text-white/35">v1.0.0</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold">Vyom PC</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                The desk body. Deep-work context, hotkeys and streaming replies on the big screen.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Meta>WIN · MACOS · LINUX</Meta>
                <Meta>SETUP · ~92 MB</Meta>
              </div>
              <button
                type="button"
                className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] py-3.5 font-semibold transition-colors duration-300 group-hover:border-cyan-300/40"
              >
                <Download className="h-4 w-4" />
                Download for PC
              </button>
            </SpotlightCard>
          </Reveal>

          {/* backend */}
          <Reveal delay={220}>
            <SpotlightCard className="glass group flex h-full flex-col rounded-3xl p-7 transition-colors duration-300 hover:border-violet-400/30">
              <div className="flex items-center justify-between">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-violet-500/30 to-cyan-500/20 ring-1 ring-inset ring-white/10">
                  <FolderGit2 className="h-7 w-7 text-violet-200" />
                </div>
                <span className="font-mono text-[10px] tracking-[0.25em] text-white/35">MIT</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-bold">Backend Source</h3>
              <p className="mt-2 text-sm leading-relaxed text-mist">
                The brain itself — one wrangler-ready Cloudflare Worker you own end to end.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Meta>WRANGLER-READY</Meta>
                <Meta>~40 KB</Meta>
              </div>
              <button
                type="button"
                className="mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] py-3.5 font-semibold transition-colors duration-300 group-hover:border-violet-400/40"
              >
                <FolderGit2 className="h-4 w-4" />
                Get the Backend
              </button>
            </SpotlightCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
