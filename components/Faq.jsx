"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "../lib/faq-data.js";
import Reveal from "./Reveal.jsx";
import SectionHead from "./SectionHead.jsx";

export default function Faq() {
  const [open, setOpen] = useState(-1);

  return (
    <section id="faq" className="relative py-28 lg:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHead
          no="06"
          kicker="QUESTIONS"
          title={
            <>
              Before you <span className="grad-text">ask.</span>
            </>
          }
        />

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {FAQS.map(([q, a], i) => (
            <Reveal key={q} delay={i * 70}>
              <div className="glass h-full overflow-hidden rounded-2xl">
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-white/90">{q}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-white/40 transition-transform duration-300 ${
                      open === i ? "rotate-180 text-fuchsia-300" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-500 ease-out ${
                    open === i ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-mist">{a}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
