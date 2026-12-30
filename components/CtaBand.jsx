import { ArrowRight, Smartphone, Terminal } from "lucide-react";
import AuroraBlobs from "./AuroraBlobs.jsx";
import Magnetic from "./Magnetic.jsx";
import Reveal from "./Reveal.jsx";

export default function CtaBand() {
  return (
    <section className="relative py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 px-6 py-16 text-center sm:px-12 sm:py-20">
            <AuroraBlobs className="opacity-70" />
            <div className="grid-lines absolute inset-0 opacity-60" />
            <div className="relative">
              <p className="font-mono text-[11px] tracking-[0.4em] text-fuchsia-300/80">FINAL TRANSMISSION</p>
              <h2 className="mt-6 font-display text-3xl font-bold leading-tight sm:text-5xl">
                Ready to meet your <span className="grad-text">second brain?</span>
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-mist">
                Grab both bodies, deploy the brain, pair once — and never context-switch between devices again.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <Magnetic>
                  <a
                    href="#downloads"
                    className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-violet-600 via-fuchsia-600 to-cyan-500 px-7 py-4 font-semibold text-white shadow-[0_0_50px_-12px_rgba(217,70,239,0.7)] transition-transform duration-300 hover:scale-[1.03]"
                  >
                    <Smartphone className="h-5 w-5" />
                    Get Vyom
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </Magnetic>
                <Magnetic strength={0.16}>
                  <a
                    href="#deploy"
                    className="glass inline-flex items-center gap-3 rounded-full px-7 py-4 font-semibold text-white/90 transition-colors duration-300 hover:border-fuchsia-400/40"
                  >
                    <Terminal className="h-5 w-5 text-fuchsia-300" />
                    Deploy the Brain
                  </a>
                </Magnetic>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
