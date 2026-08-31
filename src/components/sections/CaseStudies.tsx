"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { PanningShot, ScreenFrame, SectionIndex } from "@/components/ui";
import { selectedWork } from "@/data/caseStudies";

export function CaseStudies() {
  return (
    <section id="work" className="bg-studio py-16 md:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <SectionIndex index="01" label="Work" />
        <h2 className="font-display text-4xl font-semibold tracking-[-0.03em] text-ink sm:text-6xl md:text-8xl">
          Selected Work
        </h2>
        <p className="mt-4 max-w-xl text-[15px] text-mute sm:mt-5 sm:text-base md:text-lg">
          Named work — the builds we stand behind.
        </p>
      </div>

      <div className="mt-12 space-y-16 sm:mt-16 md:space-y-36">
        {selectedWork.map((study, index) => {
          const reverse = index % 2 === 1;
          const format = study.format ?? "web";
          const featured = index < 2;
          return (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              className={
                featured
                  ? "space-y-6"
                  : "mx-auto grid max-w-[1440px] items-end gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-16"
              }
            >
              <Link
                href={`/work/${study.slug}`}
                className={`group block text-left ${
                  featured
                    ? "w-full"
                    : `lg:col-span-8 ${reverse ? "lg:order-2" : ""}`
                }`}
              >
                <div className="overflow-hidden">
                  <div className="origin-center overflow-hidden transition-transform duration-700 ease-out group-hover:scale-[1.03]">
                    {featured ? (
                      <div className="relative">
                        <PanningShot
                          src={study.scan}
                          alt={study.title}
                          aspect="wide"
                        />
                        <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-between p-5 md:p-8">
                          <p className="font-mono text-[11px] tracking-[0.2em] text-white/70">
                            {String(index + 1).padStart(2, "0")} / WORK
                          </p>
                        </div>
                      </div>
                    ) : (
                      <ScreenFrame
                        src={study.scan}
                        alt={study.title}
                        aspect={format}
                        pan
                      />
                    )}
                  </div>
                </div>
              </Link>

              <div
                className={
                  featured
                    ? "mx-auto grid max-w-[1440px] gap-8 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-16"
                    : `lg:col-span-4 ${reverse ? "lg:order-1" : ""}`
                }
              >
                <div className={featured ? "lg:col-span-5" : undefined}>
                  <p className="font-mono text-[11px] tracking-[0.2em] text-mute">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-3 font-display text-[1.75rem] font-semibold tracking-[-0.03em] text-ink sm:text-3xl md:text-5xl">
                    <Link
                      href={`/work/${study.slug}`}
                      className="transition-colors hover:text-mute"
                    >
                      {study.title}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm text-mute">{study.industry}</p>
                  <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-mute uppercase">
                    {study.services.join(" / ")}
                  </p>
                </div>
                <div className={featured ? "lg:col-span-7" : "mt-6"}>
                  <p className="max-w-xl text-base leading-relaxed text-mute">
                    {study.description}
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-mute">
                    {study.challenge}
                  </p>
                  {study.results && study.results.length > 0 && (
                    <dl className="mt-6 flex flex-wrap gap-8">
                      {study.results.map((result) => (
                        <div key={result.label}>
                          <dt className="font-mono text-[10px] tracking-[0.16em] text-mute uppercase">
                            {result.label}
                          </dt>
                          <dd className="mt-1 font-display text-2xl font-semibold text-ink">
                            {result.metric}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}
                  <Link
                    href={`/work/${study.slug}`}
                    className="group/cta mt-6 inline-flex min-h-11 items-center gap-2 font-display text-sm font-semibold tracking-[0.08em] text-ink uppercase"
                  >
                    View Case Study
                    <span className="inline-block transition-transform duration-300 group-hover/cta:translate-x-1 group-hover/cta:rotate-45">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
