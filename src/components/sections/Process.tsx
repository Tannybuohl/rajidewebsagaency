"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { SectionIndex } from "@/components/ui";

const steps = [
  {
    number: "01",
    title: "Discover",
    text: "We start with the problem, the audience, and what success actually looks like.",
  },
  {
    number: "02",
    title: "Strategize",
    text: "We define the pages, flows, and constraints before anyone opens Figma.",
  },
  {
    number: "03",
    title: "Design",
    text: "UI, type, and structure designed around the brand and the conversion path.",
  },
  {
    number: "04",
    title: "Develop",
    text: "We build in Next.js — fast, responsive, and ready to extend.",
  },
  {
    number: "05",
    title: "Launch",
    text: "QA, deploy, and hand over a site that is live and measurable.",
  },
  {
    number: "06",
    title: "Grow",
    text: "Iterate on what the data shows. The site is a foundation, not a one-off.",
  },
];

export function Process() {
  const [active, setActive] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const start = window.innerHeight * 0.25;
      const range = Math.max(rect.height - window.innerHeight * 0.35, 1);
      const progress = Math.min(1, Math.max(0, (start - rect.top) / range));
      setActive(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="border-t border-line bg-studio py-16 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-16">
        <SectionIndex index="05" label="Process" />
        <h2 className="font-display text-4xl leading-[1.02] font-semibold tracking-[-0.03em] text-ink sm:text-6xl sm:leading-[0.95] md:text-8xl">
          From idea to launch.
        </h2>

        <div className="mt-12 grid gap-10 sm:mt-16 lg:grid-cols-12 lg:gap-12">
          <ol className="lg:col-span-5">
            {steps.map((step, i) => (
              <li key={step.number}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex w-full items-baseline gap-4 border-l py-4 pl-5 text-left transition-colors ${
                    active === i
                      ? "border-ink text-ink"
                      : "border-line text-mute hover:text-ink"
                  }`}
                >
                  <span className="font-mono text-[11px] tracking-[0.16em]">
                    {step.number}
                  </span>
                  <span className="font-display text-xl font-semibold sm:text-2xl md:text-3xl">
                    {step.title}
                  </span>
                </button>
              </li>
            ))}
          </ol>

          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-28">
              <div className="mb-8 h-px bg-line">
                <motion.div
                  className="h-px bg-ink"
                  animate={{ width: `${((active + 1) / steps.length) * 100}%` }}
                  transition={{ duration: 0.35 }}
                />
              </div>
              <p className="overflow-hidden font-display text-5xl leading-none font-semibold text-ink/10 sm:text-7xl md:text-8xl">
                {steps[active].number}
              </p>
              <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-mute uppercase sm:mt-6">
                Step {steps[active].number}
              </p>
              <h3 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-ink sm:mt-3 sm:text-4xl md:text-5xl">
                {steps[active].title}
              </h3>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-mute md:text-lg">
                {steps[active].text}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
