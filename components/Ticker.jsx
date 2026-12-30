const ITEMS = [
  "VYOM MOBILE",
  "VYOM PC",
  "ONE SHARED BRAIN",
  "CLOUDFLARE WORKERS",
  "SECRET-CODE PAIRING",
  "REAL-TIME SYNC",
  "SELF-HOSTED",
  "JARVIS-STYLE AI",
  "AI AGENT",
];

function Row({ hidden }) {
  return (
    <div aria-hidden={hidden || undefined} className="flex items-center gap-10 pr-10">
      {ITEMS.map((t) => (
        <span key={t} className="flex items-center gap-10">
          <span className="whitespace-nowrap">{t}</span>
          <span className="h-1.5 w-1.5 rotate-45 bg-gradient-to-br from-fuchsia-400 to-cyan-300" />
        </span>
      ))}
    </div>
  );
}

export default function Ticker() {
  return (
    <section className="marquee relative overflow-hidden border-y border-white/10 bg-black/50 py-5">
      <div className="marquee-track font-display text-xs font-semibold tracking-[0.35em] text-white/55">
        <Row />
        <Row hidden />
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#050509] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#050509] to-transparent" />
    </section>
  );
}
