"use client";

import { motion } from "framer-motion";
import { CalButton } from "@/components/ui";
import { CAL_LINK } from "@/lib/site";

export function FinalCta() {
  return (
    <section className="relative overflow-hidden bg-black py-20 md:py-40">
      <p className="pointer-events-none absolute right-0 bottom-[-8%] font-display text-[22vw] leading-none font-semibold text-white/[0.04] select-none md:right-[-4%] md:text-[18vw]">
        GROW.
      </p>
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16"
      >
        <p className="mb-8 font-mono text-[11px] tracking-[0.22em] text-white/50 uppercase">
          Available for projects
        </p>
        <h2 className="max-w-5xl font-display text-4xl leading-[1.02] font-semibold tracking-[-0.04em] text-white sm:text-7xl sm:leading-[0.95] md:text-[6.5rem]">
          Have something worth building?
        </h2>
        <p className="mt-8 max-w-xl text-base text-white/55 md:text-lg">
          Let&apos;s turn your idea into a digital experience people remember.
        </p>
        <div className="mt-12">
          <CalButton
            calLink={CAL_LINK}
            variant="primary"
            className="w-full bg-white text-black hover:bg-lime hover:text-black sm:w-auto"
          >
            Start a Project ↗
          </CalButton>
        </div>
      </motion.div>
    </section>
  );
}
