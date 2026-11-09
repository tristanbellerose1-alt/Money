import { CtaLink } from "@/components/cta-link";
import { Reveal } from "@/components/reveal";
import { OpenBoxStudy, StudyFigure } from "@/components/studies";
import { experienceHref } from "@/lib/site";

export function Product() {
  return (
    <section id="discover" className="bg-ink py-24 text-ivory sm:py-32 lg:py-40">
      <div className="shell">
        <Reveal>
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            <StudyFigure
              label="Object study"
              tone="dark"
              className="lg:col-span-7"
              mediaClassName="aspect-[5/4]"
            >
              <OpenBoxStudy />
            </StudyFigure>
            <div className="lg:col-span-4 lg:col-start-9">
              <p className="kicker text-rose">For couples</p>
              <h2 className="display mt-6 text-ivory">Meet MONEY.</h2>
              <p className="mt-8 text-base leading-[1.75] text-mist">
                A thoughtfully curated experience for couples who want to
                understand each other better, have meaningful conversations
                about money and build a future together.
              </p>
              <CtaLink href={experienceHref} className="mt-10">
                Explore the experience
              </CtaLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
