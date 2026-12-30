import Reveal from "./Reveal.jsx";

export default function SectionHead({ no, kicker, title, sub }) {
  return (
    <Reveal>
      <div className="max-w-3xl">
        <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.4em] text-white/40">
          <span className="grad-text font-bold">{no}</span>
          <span className="h-px w-12 bg-gradient-to-r from-fuchsia-400/70 to-transparent" />
          <span>{kicker}</span>
        </div>
        <h2 className="mt-6 font-display text-3xl font-bold leading-[1.06] tracking-tight text-white sm:text-4xl lg:text-[3.3rem]">
          {title}
        </h2>
        {sub ? (
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">{sub}</p>
        ) : null}
      </div>
    </Reveal>
  );
}
