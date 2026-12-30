"use client";
import { useEffect, useRef, useState } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";

const SCRIPT = [
  { type: "cmd", text: "npm install -g wrangler" },
  { type: "out", text: "added wrangler 4.x in 2.1s" },
  { type: "cmd", text: "wrangler login" },
  { type: "ok", text: "✓ logged in as you@yourdomain.dev" },
  { type: "cmd", text: "cd vyom-backend" },
  { type: "cmd", text: "wrangler deploy" },
  { type: "out", text: "uploaded vyom-core · 1.2 kB gzip · 0.9s" },
  { type: "link", text: "live → https://vyom-core.your-name.workers.dev" },
  { type: "cmd", text: "wrangler secret put VYOM_SECRET_CODE" },
  { type: "out", text: "enter secret › ••••••••" },
  { type: "ok", text: "✓ secret bound — both bodies can pair now" },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function Line({ l }) {
  if (l.type === "cmd") {
    return (
      <p>
        <span className="text-violet-300">$</span> <span className="text-white/95">{l.text}</span>
      </p>
    );
  }
  if (l.type === "ok") return <p className="text-emerald-300/90">{l.text}</p>;
  if (l.type === "link")
    return (
      <p className="text-cyan-300 underline decoration-cyan-300/40 underline-offset-4">{l.text}</p>
    );
  return <p className="text-white/50">{l.text}</p>;
}

export default function Terminal() {
  const rootRef = useRef(null);
  const [lines, setLines] = useState([]);
  const [cur, setCur] = useState("");
  const [done, setDone] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    let cancelled = false;

    const run = async () => {
      setLines([]);
      setCur("");
      setDone(false);
      for (const item of SCRIPT) {
        if (cancelled) return;
        if (item.type === "cmd") {
          for (let k = 1; k <= item.text.length; k++) {
            if (cancelled) return;
            setCur(item.text.slice(0, k));
            await sleep(24 + Math.random() * 26);
          }
          await sleep(240);
          if (cancelled) return;
          setLines((p) => [...p, item]);
          setCur("");
        } else {
          await sleep(430);
          if (cancelled) return;
          setLines((p) => [...p, item]);
        }
      }
      if (!cancelled) setDone(true);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          io.disconnect();
          run();
        }
      },
      { threshold: 0.3 }
    );
    io.observe(node);
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, [runKey]);

  const copy = async () => {
    try {
      const text = SCRIPT.filter((l) => l.type === "cmd").map((l) => `$ ${l.text}`).join("\n");
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div
      ref={rootRef}
      className="overflow-hidden rounded-2xl border border-white/12 bg-[#07070d]/90 shadow-[0_30px_80px_-30px_rgba(139,92,246,0.45)]"
    >
      <div className="flex items-center gap-2 border-b border-white/8 bg-white/[0.02] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[11px] text-white/40">vyom-backend — zsh</span>
        <div className="ml-auto flex items-center gap-2">
          <button
            onClick={copy}
            aria-label="Copy commands"
            className="flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 font-mono text-[10px] text-white/50 transition-colors hover:border-fuchsia-400/40 hover:text-white"
          >
            {copied ? <Check className="h-3 w-3 text-emerald-300" /> : <Copy className="h-3 w-3" />}
            {copied ? "copied" : "copy"}
          </button>
          <button
            onClick={() => setRunKey((r) => r + 1)}
            aria-label="Replay deploy sequence"
            className="flex items-center gap-1.5 rounded-lg border border-white/10 px-2.5 py-1.5 font-mono text-[10px] text-white/50 transition-colors hover:border-fuchsia-400/40 hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
            replay
          </button>
        </div>
      </div>

      <div className="min-h-[430px] p-5 font-mono text-[12.5px] leading-7 sm:p-6 sm:text-[13px]">
        {lines.map((l, i) => (
          <Line key={i} l={l} />
        ))}
        {!done && (
          <p>
            <span className="text-violet-300">$</span> <span className="text-white/95">{cur}</span>
            <span className="caret" />
          </p>
        )}
        {done && (
          <p>
            <span className="text-violet-300">$</span> <span className="caret" />
          </p>
        )}
      </div>
    </div>
  );
}
