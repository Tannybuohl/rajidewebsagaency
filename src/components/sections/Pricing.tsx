"use client";

import { motion } from "framer-motion";
import { CalButton } from "@/components/ui";
import { CAL_LINK } from "@/lib/site";

const startingPoints = [
  {
    name: "Landing Page",
    price: "From $205.36",
    note: "One focused page — offer, proof, and a clear next step.",
  },
  {
    name: "Business Website",
    price: "From $555.87",
    note: "A small multi-page site built in Next.js, ready to grow.",
  },
  {
    name: "E-commerce",
    price: "From $1,485.40",
    note: "Storefront, payments, and the flows that turn attention into orders.",
  },
  {
    name: "Web Application",
    price: "Custom",
    note: "Scoped around the product. We estimate after we understand the work.",
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="border-t border-line bg-studio py-16 md:py-28 lg:py-36">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-16">
        <h2 className="max-w-4xl font-display text-[1.85rem] font-semibold tracking-[-0.03em] text-ink sm:text-6xl md:text-7xl">
          Every project is different.
        </h2>
        <p className="mt-5 max-w-xl text-base text-mute md:text-lg">
          Tell us what you&apos;re building and we&apos;ll recommend the right
          approach.
        </p>

        <div className="mt-14 divide-y divide-line border-y border-line">
          {startingPoints.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="grid gap-3 py-8 md:grid-cols-[1fr_auto_1.2fr] md:items-baseline md:gap-10"
            >
              <h3 className="font-display text-2xl font-semibold text-ink md:text-3xl">
                {item.name}
              </h3>
              <p className="font-display text-2xl text-ink md:text-3xl">{item.price}</p>
              <p className="text-sm text-mute">{item.note}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-10">
          <CalButton calLink={CAL_LINK} variant="primary" className="w-full sm:w-auto">
            Get a Project Estimate ↗
          </CalButton>
        </div>
      </div>
    </section>
  );
}
