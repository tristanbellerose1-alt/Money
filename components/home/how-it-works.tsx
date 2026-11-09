import { Reveal } from "@/components/reveal";

const steps = [
  {
    number: "01",
    title: "Open it",
    body: "Discover the box and choose your first experience.",
  },
  {
    number: "02",
    title: "Explore it",
    body: "Answer, discuss, challenge and discover each other.",
  },
  {
    number: "03",
    title: "Build on it",
    body: "Turn your conversations into shared decisions and meaningful goals.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="shell">
        <Reveal>
          <p className="kicker text-muted">How it works</p>
          <h2 className="display mt-5 max-w-3xl text-ink">
            An experience that unfolds together.
          </h2>
          <ol className="mt-14 grid border-t border-ink/15 md:grid-cols-3">
            {steps.map((step) => (
              <li
                key={step.number}
                className="border-b border-ink/15 py-10 md:border-r md:border-b-0 md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              >
                <p className="font-sans text-6xl leading-none font-light tracking-[-0.04em] text-burgundy tabular-nums sm:text-7xl">
                  {step.number}
                </p>
                <h3 className="mt-8 text-[0.78rem] uppercase tracking-[0.2em]">
                  {step.title}
                </h3>
                <p className="mt-4 max-w-xs text-base leading-[1.7] text-muted">
                  {step.body}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
