"use client";

const reasons = [
  {
    number: "01",
    title: "Strategy before pixels",
    text: "Understand the problem before designing the solution.",
  },
  {
    number: "02",
    title: "Design meets development",
    text: "Design and development work together instead of operating in silos.",
  },
  {
    number: "03",
    title: "Built for real users",
    text: "Interfaces focus on usability, clarity and conversion.",
  },
  {
    number: "04",
    title: "No unnecessary complexity",
    text: "Focus on what makes the product better.",
  },
  {
    number: "05",
    title: "Built to grow",
    text: "Websites should be foundations for growth.",
  },
];

export function WhyUs() {
  return (
    <section className="border-t border-line bg-studio py-20 md:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16">
        <h2 className="max-w-4xl font-display text-5xl leading-[0.95] font-semibold tracking-[-0.03em] text-ink sm:text-6xl md:text-8xl">
          Why businesses
          <br />
          choose us.
        </h2>
        <div className="mt-16 divide-y divide-line border-y border-line">
          {reasons.map((reason) => (
            <div
              key={reason.number}
              className="group grid gap-3 py-8 md:grid-cols-[100px_1fr] md:items-baseline md:gap-10 xl:grid-cols-[120px_1.1fr_1fr]"
            >
              <p className="font-display text-5xl leading-none text-ink/15 transition-colors group-hover:text-lime md:text-6xl">
                {reason.number}
              </p>
              <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
                {reason.title}
              </h3>
              <p className="text-sm leading-relaxed text-mute md:text-base lg:pt-2">
                {reason.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
