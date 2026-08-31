"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalButton, PanningShot } from "@/components/ui";
import { heroFrames } from "@/data/caseStudies";
import { CAL_LINK } from "@/lib/site";

const cycleWords = ["Design.", "Build.", "Grow."] as const;

function TypeCycle() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced) return;
    const word = cycleWords[index];
    const pause = !deleting && text === word;
    const delay = deleting ? 42 : pause ? 1400 : 78;

    const timer = window.setTimeout(() => {
      if (!deleting) {
        if (text === word) setDeleting(true);
        else setText(word.slice(0, text.length + 1));
        return;
      }
      if (text === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % cycleWords.length);
        return;
      }
      setText(word.slice(0, text.length - 1));
    }, delay);

    return () => window.clearTimeout(timer);
  }, [deleting, index, reduced, text]);

  if (reduced) {
    return <span>Design. Build. Grow.</span>;
  }

  return (
    <span className="inline-flex min-h-[1em] min-w-[8ch] items-baseline">
      {text}
      <span
        aria-hidden
        className="ml-0.5 inline-block h-[0.9em] w-[1.5px] translate-y-[0.08em] bg-ink/70"
        style={{ animation: "caret-blink 1s steps(1) infinite" }}
      />
    </span>
  );
}

const frameLayout = [
  {
    className: "left-[-6%] top-[4%] w-[88%] rotate-[-2.5deg]",
    depth: 18,
  },
  {
    className: "right-[-10%] top-[16%] w-[58%] rotate-[3deg]",
    depth: 28,
  },
  {
    className: "bottom-[6%] left-[8%] w-[62%] rotate-[-1.5deg]",
    depth: 16,
  },
  {
    className: "right-[6%] bottom-[-4%] w-[44%] rotate-[2deg]",
    depth: 12,
  },
];

const frames = heroFrames.map((frame, i) => ({
  src: frame.src,
  label: frame.label,
  className: frameLayout[i].className,
  depth: frameLayout[i].depth,
}));

export function Hero() {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-studio lg:min-h-[100svh]"
      onMouseMove={(e) => {
        if (window.matchMedia("(pointer: coarse)").matches) return;
        const rect = e.currentTarget.getBoundingClientRect();
        setOffset({
          x: (e.clientX - rect.left) / rect.width - 0.5,
          y: (e.clientY - rect.top) / rect.height - 0.5,
        });
      }}
    >
      <p className="pointer-events-none absolute top-[16%] left-[-3%] hidden font-display text-[13vw] leading-none font-semibold text-ink/[0.035] select-none lg:block">
        DESIGN. BUILD. GROW.
      </p>

      <p className="pointer-events-none absolute top-1/2 left-4 hidden -translate-y-1/2 font-mono text-[10px] tracking-[0.32em] text-mute uppercase [writing-mode:vertical-rl] rotate-180 md:left-6 lg:block">
        Available for projects
      </p>

      <div className="pointer-events-none absolute top-20 right-0 bottom-0 hidden w-[48%] lg:block">
        {frames.map((frame, i) => (
          <motion.figure
            key={frame.src}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 + i * 0.09, duration: 0.6 }}
            style={{
              x: offset.x * frame.depth,
              y: offset.y * frame.depth,
            }}
            className={`absolute overflow-hidden border border-line bg-black shadow-[0_40px_90px_-30px_rgba(17,17,17,0.55)] ${frame.className}`}
          >
            <PanningShot src={frame.src} alt="" delay={i * 1.8} />
            <figcaption className="absolute bottom-2 left-2 bg-black/80 px-2 py-1 font-mono text-[9px] tracking-[0.16em] text-white uppercase">
              {frame.label}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1440px] grid-cols-1 px-5 pt-24 pb-12 sm:px-8 sm:pt-28 lg:min-h-[100svh] lg:grid-cols-12 lg:items-end lg:px-16 lg:pb-16">
        <div className="lg:col-span-6">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 flex flex-wrap items-baseline gap-x-3 font-mono text-[10px] tracking-[0.22em] uppercase sm:mb-7 sm:text-[11px]"
          >
            <span className="text-mute">Digital Design & Development Studio</span>
            <span className="hidden text-line sm:inline">/</span>
            <span className="text-ink">
              <TypeCycle />
            </span>
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="font-display text-[2.15rem] leading-[1.02] font-semibold tracking-[-0.04em] text-ink sm:text-6xl sm:leading-[0.96] md:text-7xl xl:text-[5rem]"
          >
            We build digital experiences that move businesses forward.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-6 max-w-md text-[15px] leading-relaxed text-mute sm:mt-7 sm:text-base md:text-lg"
          >
            Raji Dewebs designs and builds distinctive websites, digital
            products, and brand experiences for ambitious businesses.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24 }}
            className="mt-8 flex flex-col items-stretch gap-5 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6"
          >
            <CalButton calLink={CAL_LINK} variant="primary" className="w-full sm:w-auto">
              Start a Project ↗
            </CalButton>
            <a
              href="#work"
              className="text-center font-display text-sm font-semibold tracking-[0.14em] text-ink uppercase underline decoration-line underline-offset-8 transition-colors hover:text-mute sm:text-left"
            >
              Explore Our Work ↓
            </a>
          </motion.div>

          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="relative mt-12 overflow-hidden border border-line bg-black shadow-[0_24px_50px_-24px_rgba(17,17,17,0.45)] lg:hidden"
          >
            <PanningShot src={frames[0].src} alt="" />
            <figcaption className="absolute bottom-2 left-2 bg-black/80 px-2 py-1 font-mono text-[9px] tracking-[0.16em] text-white uppercase">
              {frames[0].label}
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
