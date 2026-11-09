import { Reveal } from "@/components/reveal";
import { LetterStudy, StudyFigure } from "@/components/studies";

export function Philosophy() {
  return (
    <section id="philosophy" className="bg-ivory py-24 sm:py-32 lg:py-40">
      <div className="shell">
        <Reveal>
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <p className="kicker text-muted">Our philosophy</p>
              <h2 className="display mt-6 max-w-xl text-ink">
                Some conversations{" "}
                <em className="italic text-burgundy">change everything.</em>
              </h2>
              <div className="measure mt-8 space-y-5 border-l border-burgundy pl-6 text-base leading-[1.75] text-muted">
                <p>
                  Money influences the way we dream, make decisions, plan our
                  future and experience life together. Yet some of the most
                  important conversations are often the ones we avoid.
                </p>
                <p>
                  MONEY creates an environment where couples can explore these
                  conversations naturally, through thoughtfully designed
                  experiences.
                </p>
              </div>
            </div>
            <StudyFigure
              label="A letter, unsealed"
              className="lg:col-span-5 lg:col-start-8"
              mediaClassName="aspect-[3/4]"
            >
              <LetterStudy />
            </StudyFigure>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
