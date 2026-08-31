"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PanningShot, ScreenFrame, SectionIndex, sectionLabel } from "@/components/ui";
import { selectedWork, type CaseStudy } from "@/data/caseStudies";

function CaseStudyModal({
  study,
  isOpen,
  onClose,
}: {
  study: CaseStudy | null;
  isOpen: boolean;
  onClose: () => void;
}) {
  if (!study) return null;
  const format = study.format ?? "web";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/55"
          />
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 32 }}
            className="fixed inset-0 z-50 overflow-y-auto"
          >
            <div className="flex min-h-full items-start justify-center p-3 pt-16 sm:p-4 md:p-10">
              <div className="relative w-full max-w-5xl border border-line bg-studio">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center border border-line bg-surface text-ink"
                  aria-label="Close case study"
                >
                  ×
                </button>

                <div className="p-5 sm:p-6 md:p-10">
                  <p className="font-mono text-[11px] tracking-[0.18em] text-mute uppercase">
                    {study.category} · {study.year}
                  </p>
                  <h2 className="mt-3 font-display text-[1.75rem] font-semibold text-ink sm:text-3xl md:text-5xl">
                    {study.title}
                  </h2>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-mute">
                    {study.description}
                  </p>

                  <dl className="mt-8 grid gap-6 border-y border-line py-6 sm:grid-cols-4">
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.16em] text-mute uppercase">
                        Client
                      </dt>
                      <dd className="mt-1 text-sm text-ink">{study.clientName}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.16em] text-mute uppercase">
                        Industry
                      </dt>
                      <dd className="mt-1 text-sm text-ink">{study.industry}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.16em] text-mute uppercase">
                        Services
                      </dt>
                      <dd className="mt-1 text-sm text-ink">
                        {study.services.join(", ")}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[10px] tracking-[0.16em] text-mute uppercase">
                        Year
                      </dt>
                      <dd className="mt-1 text-sm text-ink">{study.year}</dd>
                    </div>
                  </dl>

                  <div className="mt-10 grid gap-8 md:grid-cols-2">
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        Challenge
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-mute">
                        {study.challenge}
                      </p>
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-ink">
                        Approach
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-mute">
                        {study.solution}
                      </p>
                    </div>
                  </div>

                  <div className="mt-12">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      Design
                    </h3>
                    <p className="mt-2 text-sm text-mute">
                      Page sections from the live interface — one screen at a
                      time.
                    </p>
                    <div className="mt-6 space-y-6">
                      {study.sections.map((src, i) => (
                        <ScreenFrame
                          key={src}
                          src={src}
                          alt={`${study.title} ${sectionLabel(i)}`}
                          label={sectionLabel(i)}
                          aspect={format}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="mt-12">
                    <h3 className="font-display text-lg font-semibold text-ink">
                      Development
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-mute">
                      {study.fullDescription}
                    </p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {study.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="border border-line px-3 py-1 font-mono text-[11px] text-mute"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {study.results && study.results.length > 0 && (
                    <div className="mt-12">
                      <h3 className="font-display text-lg font-semibold text-ink">
                        Result
                      </h3>
                      <div className="mt-5 grid grid-cols-2 gap-6 sm:grid-cols-3">
                        {study.results.map((result) => (
                          <div key={result.label}>
                            <p className="font-display text-3xl font-semibold text-ink">
                              {result.metric}
                            </p>
                            <p className="mt-1 text-xs text-mute">
                              {result.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {study.liveUrl && (
                    <a
                      href={study.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-10 inline-flex items-center gap-2 bg-black px-6 py-3 font-display text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-lime hover:text-black"
                    >
                      Visit live site ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export function CaseStudies() {
  const [selected, setSelected] = useState<CaseStudy | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openStudy = (study: CaseStudy) => {
    setSelected(study);
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeStudy = () => {
    setIsOpen(false);
    document.body.style.overflow = "auto";
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeStudy();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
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
              if (!study) return null;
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
                  <button
                    type="button"
                    onClick={() => openStudy(study)}
                    className={`group text-left ${
                      featured
                        ? "block w-full"
                        : `lg:col-span-8 ${reverse ? "lg:order-2" : ""}`
                    }`}
                  >
                    <div
                      className={
                        featured
                          ? "overflow-hidden"
                          : "overflow-hidden"
                      }
                    >
                      <div className="origin-center overflow-hidden transition-transform duration-500 group-hover:scale-[1.015]">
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
                  </button>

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
                        {study.title}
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
                      <button
                        type="button"
                        onClick={() => openStudy(study)}
                        className="group/cta mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold tracking-[0.08em] text-ink uppercase"
                      >
                        View Case Study
                        <span className="inline-block transition-transform duration-300 group-hover/cta:translate-x-1 group-hover/cta:rotate-45">
                          →
                        </span>
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
      </section>

      <CaseStudyModal study={selected} isOpen={isOpen} onClose={closeStudy} />
    </>
  );
}
