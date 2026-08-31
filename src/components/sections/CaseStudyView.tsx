import Image from "next/image";
import Link from "next/link";
import {
  assetPath,
  getAdjacentWork,
  type CaseStudy,
} from "@/data/caseStudies";

function frameLabel(index: number) {
  const labels = [
    "01 / Hero",
    "02 / Page",
    "03 / Page",
    "04 / Page",
    "05 / Page",
    "06 / Page",
    "07 / Page",
    "08 / Page",
  ];
  return labels[index] ?? `${String(index + 1).padStart(2, "0")} / Page`;
}

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const { prev, next } = getAdjacentWork(study.slug);
  const format = study.format ?? "web";
  const hero = assetPath(study.image);

  return (
    <article className="bg-studio">
      <div className="mx-auto max-w-[1440px] px-5 pt-28 sm:px-8 sm:pt-32 lg:px-16">
        <Link
          href="/#work"
          className="inline-flex min-h-11 items-center font-mono text-[11px] tracking-[0.16em] text-mute uppercase transition-colors hover:text-ink"
        >
          ← All work
        </Link>

        <p className="mt-8 font-mono text-[11px] tracking-[0.18em] text-mute uppercase">
          {study.category} · {study.year}
        </p>
        <h1 className="mt-3 max-w-4xl font-display text-[2.15rem] leading-[1.02] font-semibold tracking-[-0.03em] text-ink sm:text-5xl md:text-7xl">
          {study.title}
        </h1>
        <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-mute sm:text-lg">
          {study.description}
        </p>
      </div>

      <div className="relative mt-10 aspect-[16/11] overflow-hidden bg-black sm:mt-14 md:aspect-[16/8]">
        <Image
          src={hero}
          alt={`${study.title} — full page`}
          fill
          priority
          sizes="100vw"
          className="object-cover object-top"
        />
      </div>

      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 md:py-16 lg:px-16">
        <dl className="grid gap-6 border-y border-line py-6 sm:grid-cols-2 lg:grid-cols-4">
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

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink md:text-2xl">
              Challenge
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mute">
              {study.challenge}
            </p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink md:text-2xl">
              Approach
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-mute">
              {study.solution}
            </p>
          </div>
        </div>

        {study.results && study.results.length > 0 && (
          <div className="mt-12 border-y border-line py-10 md:mt-16">
            <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink md:text-2xl">
              Result
            </h2>
            <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-3">
              {study.results.map((result) => (
                <div key={result.label}>
                  <p className="font-display text-3xl font-semibold tracking-[-0.03em] text-ink md:text-4xl">
                    {result.metric}
                  </p>
                  <p className="mt-1 text-xs text-mute">{result.label}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-12 md:mt-16">
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink md:text-2xl">
            Design
          </h2>
          <p className="mt-2 text-sm text-mute">
            Page sections from the interface — one screen at a time.
          </p>
          <div className="mt-6 space-y-5 md:space-y-8">
            {study.sections.map((src, i) => (
              <figure
                key={src}
                className="overflow-hidden border border-line bg-black"
              >
                <div
                  className={
                    format === "app"
                      ? "relative aspect-[4/5]"
                      : "relative aspect-[16/10]"
                  }
                >
                  <Image
                    src={assetPath(src)}
                    alt={`${study.title} ${frameLabel(i)}`}
                    fill
                    sizes="(min-width: 1440px) 1100px, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="border-t border-line bg-studio px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-mute uppercase">
                  {frameLabel(i)}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        <div className="mt-12 md:mt-16">
          <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-ink md:text-2xl">
            Development
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-mute">
            {study.fullDescription}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {study.technologies.map((tech) => (
              <li
                key={tech}
                className="border border-line px-3 py-1 font-mono text-[11px] text-mute"
              >
                {tech}
              </li>
            ))}
          </ul>
        </div>

        {study.liveUrl && (
          <a
            href={study.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex min-h-12 w-full items-center justify-center bg-black px-6 py-3 font-display text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-lime hover:text-black sm:w-auto"
          >
            Visit live site ↗
          </a>
        )}

        <nav
          aria-label="More work"
          className="mt-16 grid gap-6 border-t border-line py-10 sm:grid-cols-2"
        >
          {prev && (
            <Link
              href={`/work/${prev.slug}`}
              className="group block min-h-16"
            >
              <p className="font-mono text-[10px] tracking-[0.16em] text-mute uppercase">
                Previous
              </p>
              <p className="mt-2 font-display text-xl font-semibold text-ink transition-colors group-hover:text-mute md:text-2xl">
                ← {prev.title}
              </p>
            </Link>
          )}
          {next && (
            <Link
              href={`/work/${next.slug}`}
              className="group block min-h-16 sm:text-right"
            >
              <p className="font-mono text-[10px] tracking-[0.16em] text-mute uppercase">
                Next
              </p>
              <p className="mt-2 font-display text-xl font-semibold text-ink transition-colors group-hover:text-mute md:text-2xl">
                {next.title} →
              </p>
            </Link>
          )}
        </nav>
      </div>
    </article>
  );
}
