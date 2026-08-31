"use client";

import { motion } from "framer-motion";
import { SectionIndex } from "@/components/ui";

const reasons = [
  {
    number: "01",
    title: "One roof",
    text: "Design and development stay in the same room. No handoff gap between Figma and a live Next.js site.",
  },
  {
    number: "02",
    title: "Strategy first",
    text: "We understand the problem, the audience, and the next step — then we move pixels.",
  },
  {
    number: "03",
    title: "Named work",
    text: "The builds on this site are real. We don't pad the list with filler or invented metrics.",
  },
  {
    number: "04",
    title: "Built to grow",
    text: "A site should be a foundation — clear enough to convert, solid enough to extend.",
  },
];

export function WhyUs() {
  return (
    <section
      id="why"
      className="border-t border-line bg-studio py-16 md:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <SectionIndex index="03" label="Why" />
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-xl font-display text-4xl leading-[1.02] font-semibold tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl">
            Why Raji Dewebs
          </h2>
          <p className="max-w-sm text-[15px] leading-relaxed text-mute md:text-base">
            A four-person studio. We design, build, and ship — then stay on for
            what comes next.
          </p>
        </div>

        <ul className="mt-10 grid border-t border-line sm:mt-12 md:grid-cols-2 xl:grid-cols-4">
          {reasons.map((reason, i) => (
            <motion.li
              key={reason.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group border-b border-line py-7 md:border-r md:px-6 md:py-8 md:first:pl-0 xl:border-b-0 xl:last:border-r-0 xl:last:pr-0"
            >
              <p className="font-mono text-[11px] tracking-[0.18em] text-mute transition-colors duration-300 group-hover:text-ink">
                {reason.number}
              </p>
              <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-ink transition-colors duration-300 group-hover:text-ink md:text-2xl">
                {reason.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mute">
                {reason.text}
              </p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
