import { Reveal } from "@/components/reveal";
import {
  CardsStudy,
  EnvelopeStudy,
  JournalStudy,
  OpenBoxStudy,
  StudyFigure,
  TokensStudy,
} from "@/components/studies";

export function Physical() {
  return (
    <section className="bg-stone py-24 sm:py-32 lg:py-40">
      <div className="shell">
        <Reveal>
          <div className="grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="kicker text-muted">Inside</p>
              <h2 className="display mt-5 max-w-3xl text-ink">
                Designed to be opened.
                <span className="mt-2 block italic">Made to be remembered.</span>
              </h2>
            </div>
            <p className="max-w-sm text-base leading-[1.75] text-muted lg:col-span-4 lg:col-start-9">
              Premium packaging. Sealed envelopes. Carefully designed cards. A
              shared journal. Physical tokens and interactive elements.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-6">
            <StudyFigure
              label="Packaging"
              className="md:col-span-7"
              mediaClassName="aspect-[4/5]"
            >
              <OpenBoxStudy />
            </StudyFigure>

            <div className="grid gap-10 md:col-span-5 md:gap-6 md:pt-20">
              <StudyFigure label="Sealed envelopes" mediaClassName="aspect-[5/4]">
                <EnvelopeStudy />
              </StudyFigure>
              <StudyFigure
                label="Cards"
                className="md:-ml-14"
                mediaClassName="aspect-[4/3]"
              >
                <CardsStudy />
              </StudyFigure>
            </div>

            <StudyFigure
              label="A shared journal"
              className="md:col-span-8 md:-mt-8"
              mediaClassName="aspect-[16/9]"
            >
              <JournalStudy />
            </StudyFigure>
            <StudyFigure
              label="Tokens"
              className="md:col-span-4"
              mediaClassName="aspect-square"
            >
              <TokensStudy />
            </StudyFigure>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
