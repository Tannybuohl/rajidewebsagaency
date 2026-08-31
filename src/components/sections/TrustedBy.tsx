"use client";

const brands = [
  "Selfish Trader",
  "Foxygenerators",
  "Medicare+",
  "Htlpv",
  "Mark",
  "Yogabnv",
  "Novyra",
  "RedState",
  "Evergreen",
];

export function TrustedBy() {
  const loop = [...brands, ...brands];

  return (
    <section className="border-y border-line bg-studio">
      <div className="mx-auto max-w-[1440px] px-5 py-10 sm:px-8 lg:px-16">
        <p className="font-mono text-[11px] tracking-[0.22em] text-mute uppercase">
          Built for
        </p>
      </div>
      <div className="overflow-hidden border-t border-line py-6 sm:py-8">
        <div className="animate-marquee flex w-max items-center gap-10 pr-10 sm:gap-20 sm:pr-16">
          {loop.map((name, i) => (
            <p
              key={`${name}-${i}`}
              className="font-display text-lg font-semibold tracking-[-0.03em] whitespace-nowrap text-ink/55 transition duration-300 hover:text-ink sm:text-2xl"
            >
              {name}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
