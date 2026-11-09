import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

const categories: { number: string; title: string; line: string; band: ReactNode }[] =
  [
    {
      number: "01",
      title: "The Foundation",
      line: "Understand each other.",
      band: <FoundationBand />,
    },
    {
      number: "02",
      title: "The Reality",
      line: "Face the numbers.",
      band: <RealityBand />,
    },
    {
      number: "03",
      title: "The Future",
      line: "Build something together.",
      band: <FutureBand />,
    },
    {
      number: "04",
      title: "After Dark",
      line: "Go beyond the numbers.",
      band: <AfterDarkBand />,
    },
    {
      number: "05",
      title: "The Game",
      line: "Make decisions together.",
      band: <GameBand />,
    },
  ];

export function Experience() {
  return (
    <section id="experience" className="bg-ink py-24 text-ivory sm:py-32 lg:py-40">
      <div className="shell">
        <Reveal>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <p className="kicker text-mist">The experience</p>
              <h2 className="display mt-6 text-ivory">
                Not another conversation{" "}
                <em className="italic text-rose">card game.</em>
              </h2>
              <p className="measure mt-8 text-base leading-[1.75] text-mist">
                A carefully designed experience that brings together meaningful
                conversations, unexpected discoveries and decisions worth making
                together.
              </p>
            </div>

            <ol className="lg:col-span-8">
              {categories.map((category) => (
                <li
                  key={category.number}
                  className="border-t border-ivory/15 py-8 transition-colors duration-300 last:border-b hover:bg-ivory/[0.03]"
                >
                  <div className="grid items-center gap-6 lg:grid-cols-12">
                    <p className="font-serif text-4xl italic leading-none text-rose tabular-nums lining-nums lg:col-span-2">
                      {category.number}
                    </p>
                    <div className="lg:col-span-4">
                      <h3 className="text-[0.78rem] uppercase tracking-[0.2em]">
                        {category.title}
                      </h3>
                      <p className="mt-3 font-serif text-[1.65rem] italic leading-tight text-ivory">
                        {category.line}
                      </p>
                    </div>
                    <div className="lg:col-span-6">{category.band}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FoundationBand() {
  return (
    <div className="relative h-24 overflow-hidden bg-stone sm:h-28" aria-hidden="true">
      <div className="absolute left-[8%] top-4 h-14 w-28 border border-ink/15 bg-ivory sm:h-16 sm:w-32" />
      <div className="absolute left-[24%] top-7 h-14 w-32 border border-burgundy/60 bg-paper sm:h-16 sm:w-36" />
    </div>
  );
}

function RealityBand() {
  return (
    <div
      className="relative flex h-24 flex-col justify-center gap-2.5 bg-[#0c0b0a] px-6 sm:h-28"
      aria-hidden="true"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} className="block h-px bg-ivory/25" />
      ))}
      <span className="absolute top-1/2 left-6 h-px w-16 -translate-y-1/2 bg-burgundy" />
    </div>
  );
}

function FutureBand() {
  return (
    <div className="relative h-24 sm:h-28" aria-hidden="true">
      <div className="absolute inset-y-0 left-0 w-1/2 bg-ivory" />
      <div className="absolute inset-y-0 right-0 w-1/2 bg-stone" />
      <div className="absolute top-0 left-1/2 h-full w-px bg-burgundy" />
    </div>
  );
}

function AfterDarkBand() {
  return (
    <div className="relative h-24 bg-[#070605] sm:h-28" aria-hidden="true">
      <div className="absolute top-1/2 right-[16%] h-11 w-11 -translate-y-1/2 rounded-full bg-rose" />
    </div>
  );
}

function GameBand() {
  return (
    <div className="relative h-24 bg-charcoal sm:h-28" aria-hidden="true">
      <div className="absolute top-1/2 left-[26%] h-11 w-11 -translate-y-1/2 rounded-full border border-ivory/70" />
      <div className="absolute top-1/2 left-[40%] h-11 w-11 -translate-y-1/2 rounded-full bg-burgundy" />
    </div>
  );
}
