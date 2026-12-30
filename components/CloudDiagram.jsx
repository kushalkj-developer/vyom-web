import { Globe, Lock, Zap } from "lucide-react";

export default function CloudDiagram() {
  return (
    <div className="glass relative overflow-hidden rounded-3xl p-4 sm:p-8">
      <svg
        viewBox="0 0 640 380"
        className="w-full"
        role="img"
        aria-label="Vyom mobile and Vyom PC both connected to the Vyom core running on Cloudflare Workers"
      >
        <defs>
          <linearGradient id="vy-lg" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#a78bfa" />
            <stop offset="0.5" stopColor="#e879f9" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
          <radialGradient id="vy-orb" cx="0.35" cy="0.3" r="1">
            <stop offset="0" stopColor="#f0abfc" />
            <stop offset="0.55" stopColor="#7c3aed" />
            <stop offset="1" stopColor="#0e7490" />
          </radialGradient>
          <filter id="vy-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* links */}
        <path d="M 158 172 C 205 105 275 105 322 158" fill="none" stroke="url(#vy-lg)" strokeWidth="1.6" className="dash" opacity="0.75" />
        <path d="M 158 208 C 205 272 275 272 322 222" fill="none" stroke="url(#vy-lg)" strokeWidth="1.6" className="dash" opacity="0.45" />
        <path d="M 482 172 C 435 105 365 105 318 158" fill="none" stroke="url(#vy-lg)" strokeWidth="1.6" className="dash" opacity="0.75" />
        <path d="M 482 208 C 435 272 365 272 318 222" fill="none" stroke="url(#vy-lg)" strokeWidth="1.6" className="dash" opacity="0.45" />

        {/* packets */}
        <circle r="4.5" fill="#22d3ee" filter="url(#vy-glow)">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M 158 172 C 205 105 275 105 322 158" />
        </circle>
        <circle r="4.5" fill="#e879f9" filter="url(#vy-glow)">
          <animateMotion dur="2.6s" begin="1.3s" repeatCount="indefinite" path="M 322 158 C 275 105 205 105 158 172" />
        </circle>
        <circle r="4.5" fill="#22d3ee" filter="url(#vy-glow)">
          <animateMotion dur="3s" begin="0.6s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear" path="M 482 172 C 435 105 365 105 318 158" />
        </circle>
        <circle r="4.5" fill="#e879f9" filter="url(#vy-glow)">
          <animateMotion dur="3s" begin="1.9s" repeatCount="indefinite" path="M 318 222 C 365 272 435 272 482 208" />
        </circle>

        {/* phone node */}
        <g transform="translate(110 190)">
          <circle r="46" fill="#0b0b16" stroke="rgba(255,255,255,0.12)" />
          <circle r="46" fill="none" stroke="rgba(196,181,253,0.3)" strokeDasharray="2 8" className="svg-spin" />
          <rect x="-15" y="-27" width="30" height="54" rx="6" fill="none" stroke="#c4b5fd" strokeWidth="1.8" />
          <line x1="-5" y1="21" x2="5" y2="21" stroke="#c4b5fd" strokeWidth="1.8" strokeLinecap="round" />
          <text y="72" textAnchor="middle" style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.2em", fill: "#a5a5c2" }}>
            VYOM MOBILE
          </text>
        </g>

        {/* pc node */}
        <g transform="translate(530 190)">
          <circle r="46" fill="#0b0b16" stroke="rgba(255,255,255,0.12)" />
          <circle r="46" fill="none" stroke="rgba(103,232,249,0.3)" strokeDasharray="2 8" className="svg-spin" />
          <g stroke="#a5f3fc" strokeWidth="1.8" fill="none">
            <rect x="-22" y="-16" width="44" height="30" rx="3" />
            <path d="M -28 20 L 28 20 L 22 26 L -22 26 Z" />
          </g>
          <text y="72" textAnchor="middle" style={{ fontFamily: "var(--font-mono)", fontSize: "11px", letterSpacing: "0.2em", fill: "#a5a5c2" }}>
            VYOM PC
          </text>
        </g>

        {/* core */}
        <g transform="translate(320 190)">
          <circle r="74" fill="none" stroke="rgba(232,121,249,0.35)" strokeDasharray="4 10" className="svg-spin" />
          <circle r="58" fill="none" stroke="rgba(255,255,255,0.12)" />
          <circle r="40" fill="url(#vy-orb)" filter="url(#vy-glow)" />
          <circle r="40" fill="none" stroke="rgba(255,255,255,0.25)" />
          <path d="M0 -13 L3 -3 L13 0 L3 3 L0 13 L-3 3 L-13 0 L-3 -3 Z" fill="rgba(255,255,255,0.95)" />
          <text y="102" textAnchor="middle" style={{ fontFamily: "var(--font-mono)", fontSize: "12px", letterSpacing: "0.3em", fill: "#e9d5ff" }}>
            VYOM CORE
          </text>
          <text y="122" textAnchor="middle" style={{ fontFamily: "var(--font-mono)", fontSize: "10px", letterSpacing: "0.2em", fill: "#67e8f9" }}>
            CLOUDFLARE WORKERS
          </text>
        </g>
      </svg>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5 font-mono text-[10px]">
        <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-white/60">
          <Lock className="h-3 w-3 text-fuchsia-300" /> VYOM_SECRET_CODE
        </span>
        <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-white/60">
          <Globe className="h-3 w-3 text-cyan-300" /> vyom-core.your-name.workers.dev
        </span>
        <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-white/60">
          <Zap className="h-3 w-3 text-violet-300" /> ~40ms round-trip
        </span>
      </div>
    </div>
  );
}
