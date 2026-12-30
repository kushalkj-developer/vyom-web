"use client";
import { useEffect } from "react";
import { Mic, Server, ShieldCheck, X } from "lucide-react";
import { YOUTUBE_URL } from "../lib/site.js";

function Block({ icon: Icon, title, children }) {
  return (
    <div className="flex gap-4">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-gradient-to-br from-violet-500/25 to-transparent">
        <Icon className="h-5 w-5 text-fuchsia-200" />
      </div>
      <div>
        <h4 className="font-semibold text-white/95">{title}</h4>
        <p className="mt-1.5 text-sm leading-relaxed text-mist">{children}</p>
      </div>
    </div>
  );
}

export default function PrivacyModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Vyom privacy policy"
    >
      <button
        type="button"
        aria-label="Close privacy policy"
        onClick={onClose}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />
      <div className="glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-7 sm:p-10">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-5 top-5 grid h-9 w-9 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-fuchsia-400/40 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="font-mono text-[11px] tracking-[0.4em] text-white/40">VYOM · PRIVACY</p>
        <h3 className="mt-3 font-display text-2xl font-bold">Privacy, in plain words.</h3>

        <div className="mt-8 space-y-7">
          <Block icon={ShieldCheck} title="This site watches nobody">
            This page runs no analytics, no ads, no trackers and no third-party requests — even the fonts are
            served from this site. What you do here stays between you and your browser.
          </Block>
          <Block icon={Server} title="Your data stays on your infrastructure">
            The Vyom apps talk to the Cloudflare Worker <span className="text-white">you</span> deploy.
            Conversations, memory and your secret code live in your own Cloudflare account — this project
            ships no central server that can see them.
          </Block>
          <Block icon={Mic} title="Device permissions">
            The mobile app asks for microphone access for voice input and wake word; the PC app needs none.
            Nothing is recorded or uploaded beyond what your own backend processes.
          </Block>
        </div>

        <p className="mt-9 border-t border-white/10 pt-5 text-xs leading-relaxed text-white/50">
          Questions about privacy? Reach out on the Build with Kushal YouTube channel —{" "}
          <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="text-fuchsia-300 underline underline-offset-4">
            open the channel
          </a>
          .
        </p>
      </div>
    </div>
  );
}
