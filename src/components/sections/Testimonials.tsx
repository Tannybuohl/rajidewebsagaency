"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SectionIndex } from "@/components/ui";
import { publishedReviews, reviews, type ClientReview } from "@/data/reviews";

function ReviewRow({
  review,
  placeholder = false,
}: {
  review: ClientReview;
  placeholder?: boolean;
}) {
  const meta = (
    <div className="md:text-right">
      {placeholder && (
        <p className="font-mono text-[10px] tracking-[0.16em] text-mute uppercase">
          Placeholder
        </p>
      )}
      {review.image && !placeholder ? (
        <div className="mb-4 overflow-hidden bg-black md:ml-auto md:h-14 md:w-14">
          <img
            src={review.image}
            alt=""
            className="h-14 w-14 object-cover grayscale transition duration-500 group-hover:scale-[1.04] group-hover:grayscale-0"
          />
        </div>
      ) : null}
      <p className="text-sm leading-relaxed text-ink">{review.name}</p>
      {[review.role, review.company].filter(Boolean).length > 0 && (
        <p className="mt-1 text-sm leading-relaxed text-ink">
          {[review.role, review.company].filter(Boolean).join(", ")}
        </p>
      )}
      {review.service && (
        <p className="mt-1 text-sm leading-relaxed text-ink">{review.service}</p>
      )}
      {review.workSlug && !placeholder && (
        <Link
          href={`/work/${review.workSlug}`}
          className="group/link mt-4 inline-flex min-h-11 items-center gap-1 text-sm text-ink transition-colors hover:text-mute"
        >
          View project
          <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-0.5">
            →
          </span>
        </Link>
      )}
    </div>
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45 }}
      className="group grid gap-6 border-b border-line py-8 md:grid-cols-12 md:items-end md:gap-10 md:py-10"
    >
      <blockquote className="font-sans md:col-span-8 text-base leading-relaxed text-ink transition-transform duration-500 ease-out md:text-lg motion-safe:group-hover:translate-x-1">
        <span className="text-mute">“</span>
        {review.quote}
        <span className="text-mute">”</span>
      </blockquote>
      <div className="md:col-span-4">{meta}</div>
    </motion.article>
  );
}

export function Testimonials() {
  const live = publishedReviews;
  const showingPlaceholders = live.length === 0;
  const items = showingPlaceholders ? reviews.slice(0, 3) : live.slice(0, 4);

  return (
    <section
      id="clients"
      className="border-t border-line bg-studio py-16 md:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <SectionIndex index="02" label="Clients" />
        <h2 className="max-w-4xl font-display text-4xl leading-[1.02] font-semibold tracking-[-0.03em] text-ink sm:text-6xl sm:leading-[0.95] md:text-8xl">
          What our clients say.
        </h2>
        <p className="mt-4 max-w-xl text-[15px] text-mute sm:mt-5 sm:text-base md:text-lg">
          Real feedback from the businesses and people we&apos;ve had the
          opportunity to build with.
        </p>
        {showingPlaceholders && (
          <p className="mt-4 font-mono text-[11px] tracking-[0.14em] text-mute uppercase">
            Layout only — these are not real reviews.
          </p>
        )}

        <div className="mt-10 border-t border-line md:mt-14">
          {items.map((review, i) => (
            <ReviewRow
              key={review.id}
              review={review}
              placeholder={showingPlaceholders}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
