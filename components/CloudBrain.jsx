import { KeyRound, RefreshCw, Shield, Zap } from "lucide-react";
import CloudDiagram from "./CloudDiagram.jsx";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";

const POINTS = [
  [Zap, "Edge-speed sync", "Ask on your phone, pick it up on your PC — routed through Cloudflare's global edge in milliseconds."],
  [Shield, "You hold the keys", "The backend deploys to your own Cloudflare account. No shared servers, no middleman, no lock-in."],
  [RefreshCw, "Real-time handoff", "Memory, preferences and live sessions flow between the two bodies without a pause."],
  [KeyRound, "One secret code", "Deploy once, enter the same secret in both apps — and they stay paired forever."],
];

export default function CloudBrain() {
  return (
    <section id="cloud" className="relative py-28 lg:py-36">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHead
              no="02"
              kicker="THE BRAIN"
              title={
                <>
                  A <span className="grad-text">Cloudflare</span> brain in the sky.
                </>
              }
              sub="The whole backend is a single Cloudflare Worker — the relay that lets your mobile control your PC. The kind you can deploy in under a minute, then forget forever."
            />

            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {POINTS.map(([Icon, t, d], i) => (
                <Reveal key={t} delay={i * 90}>
                  <div className="flex gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent">
                      <Icon className="h-5 w-5 text-fuchsia-200" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white/95">{t}</h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-mist">{d}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={140}>
            <CloudDiagram />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
