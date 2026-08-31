"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PanningShot, SectionIndex } from "@/components/ui";

const services = [
  {
    number: "01",
    title: "Web Design",
    description:
      "Digital experiences designed around your brand and goals.",
    image: "/projects/project-7.jpg",
  },
  {
    number: "02",
    title: "Development",
    description:
      "Fast, responsive and scalable websites built for performance.",
    image: "/projects/project-1.jpg",
  },
  {
    number: "03",
    title: "UI/UX Design",
    description: "Interfaces designed around real users and real behavior.",
    image: "/projects/apptics.jpg",
  },
  {
    number: "04",
    title: "E-commerce",
    description: "Online stores designed to turn attention into revenue.",
    image: "/projects/project-6.jpg",
  },
  {
    number: "05",
    title: "Web Applications",
    description: "Custom digital products built around your business.",
    image: "/projects/project-3.jpg",
  },
  {
    number: "06",
    title: "Brand Identity",
    description: "Visual systems that make your business recognizable.",
    image: "/projects/project-8.jpg",
  },
];

export function Services() {
  const [active, setActive] = useState(0);
  const current = services[active];

  return (
    <section
      id="services"
      className="border-t border-line bg-studio py-16 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <SectionIndex index="03" label="Services" />
        <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-6xl md:text-8xl">
          What We Do
        </h2>

        <div className="mt-12 grid items-start gap-10 sm:mt-16 lg:grid-cols-12 lg:gap-14">
          <ul className="divide-y divide-line border-y border-line lg:col-span-7">
            {services.map((service, i) => {
              const open = active === i;
              return (
                <li key={service.number}>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    className="group flex w-full items-baseline gap-4 py-5 text-left sm:gap-5 sm:py-6 md:gap-8"
                  >
                    <span className="shrink-0 font-mono text-[11px] tracking-[0.18em] text-mute">
                      {service.number}
                    </span>
                    <span
                      className={`font-display text-[1.65rem] leading-[1.05] font-semibold tracking-[-0.03em] transition-colors sm:text-3xl md:text-5xl md:leading-none ${
                        open ? "text-ink" : "text-ink/30 group-hover:text-ink"
                      }`}
                    >
                      {service.title}
                    </span>
                  </button>
                  <p
                    className={`overflow-hidden text-sm leading-relaxed text-mute transition-all lg:hidden ${
                      open ? "max-h-24 pb-6" : "max-h-0"
                    }`}
                  >
                    {service.description}
                  </p>
                </li>
              );
            })}
          </ul>

          <div className="lg:hidden">
            <div className="overflow-hidden border border-line">
              <PanningShot src={current.image} alt={current.title} />
            </div>
            <p className="mt-4 font-mono text-[11px] tracking-[0.18em] text-mute uppercase">
              {current.number} / {current.title}
            </p>
          </div>

          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={current.number}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="overflow-hidden border border-line">
                    <PanningShot src={current.image} alt={current.title} />
                  </div>
                  <figcaption className="mt-6">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-mute uppercase">
                      {current.number} / {current.title}
                    </p>
                    <p className="mt-3 max-w-sm text-base leading-relaxed text-mute">
                      {current.description}
                    </p>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
