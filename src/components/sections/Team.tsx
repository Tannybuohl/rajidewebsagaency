"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionIndex } from "@/components/ui";
import { teamMembers } from "@/data/team";

export function Team() {
  return (
    <section
      id="studio"
      className="border-t border-line bg-studio py-16 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <SectionIndex index="05" label="Studio" />
        <h2 className="max-w-4xl font-display text-4xl leading-[1.02] font-semibold tracking-[-0.03em] text-ink sm:text-6xl sm:leading-[0.95] md:text-8xl">
          The people behind the pixels.
        </h2>
        <p className="mt-4 max-w-xl text-[15px] text-mute sm:mt-5 sm:text-base md:text-lg">
          A four-person studio — design, engineering, and delivery under one
          roof.
        </p>

        <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:mt-16 sm:gap-x-8 xl:grid-cols-4">
          {teamMembers.map((member, i) => (
            <motion.li
              key={member.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <article className="group">
                {member.image ? (
                  <div className="relative aspect-[4/5] overflow-hidden bg-black">
                    <Image
                      src={member.image.split("?")[0]}
                      alt={member.name}
                      fill
                      sizes="(min-width: 1280px) 25vw, 50vw"
                      className={`object-cover grayscale transition duration-700 group-hover:scale-[1.04] group-hover:grayscale-0 ${
                        member.id === "founder" ? "object-top" : "object-center"
                      }`}
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[4/5] items-center justify-center bg-black">
                    <span className="font-display text-5xl font-semibold text-white/20">
                      {member.initials}
                    </span>
                  </div>
                )}
                <h3 className="mt-4 font-display text-lg font-semibold text-ink sm:mt-5 sm:text-2xl">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs text-mute sm:text-sm">{member.role}</p>
                <p className="mt-2 text-xs leading-relaxed text-mute sm:mt-3 sm:text-sm">
                  {member.bio}
                </p>
                <p className="mt-3 font-mono text-[10px] tracking-[0.08em] break-words text-mute uppercase sm:mt-4 sm:text-[11px] sm:tracking-[0.1em]">
                  {member.skills.join(" / ")}
                </p>
              </article>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
