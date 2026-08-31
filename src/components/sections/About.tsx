"use client";

const pillars = ["DESIGN", "DEVELOPMENT", "STRATEGY", "BRANDING"];

export function About() {
  return (
    <section id="about" className="border-t border-line bg-studio">
      <div className="mx-auto grid max-w-[1440px] items-stretch lg:grid-cols-2">
        <div className="min-h-[420px] overflow-hidden bg-black lg:min-h-[720px]">
          <img
            src="/profile.jpg?v=flip"
            alt="Taiwo Raji in the studio"
            className="h-full w-full object-cover object-top grayscale"
          />
        </div>
        <div className="flex flex-col justify-between px-5 py-16 sm:px-8 md:py-24 lg:px-16">
          <div>
            <h2 className="font-display text-5xl leading-[0.9] font-semibold tracking-[-0.04em] text-ink sm:text-7xl md:text-[6.5rem]">
              WE ARE
              <br />
              RAJI
              <br />
              DEWEBS.
            </h2>
            <p className="mt-8 max-w-md text-base leading-relaxed text-mute md:text-lg">
              We&apos;re a multidisciplinary digital studio combining strategy,
              design and technology to help ambitious businesses build better
              digital experiences.
            </p>
          </div>
          <ul className="mt-16 grid grid-cols-2 gap-x-8 gap-y-4">
            {pillars.map((item) => (
              <li
                key={item}
                className="border-t border-line pt-3 font-mono text-[11px] tracking-[0.22em] text-ink"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="overflow-hidden border-t border-line py-6 text-center font-display text-[11vw] leading-none font-semibold tracking-[-0.05em] text-ink select-none">
        DESIGN. BUILD. GROW.
      </p>
    </section>
  );
}
