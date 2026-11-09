import type { Metadata } from "next";
import { CtaLink } from "@/components/cta-link";
import { LetterStudy, StudyFigure } from "@/components/studies";
import { experienceHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "MONEY creates beautifully designed physical experiences that help couples explore their relationship with money, understand each other and build a future together.",
};

export default function AboutPage() {
  return (
    <article className="bg-ivory py-28 sm:py-36">
      <div className="shell grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="kicker text-muted">About</p>
          <h1 className="display mt-6 max-w-3xl text-ink">
            A place for the conversations couples often leave unfinished.
          </h1>
          <div className="measure mt-8 space-y-5 text-base leading-[1.75] text-muted">
            <p>
              MONEY creates beautifully designed physical experiences that help
              couples explore their relationship with money, discuss their
              ambitions, understand each other and build a future together.
            </p>
            <p>
              The first flagship is a premium experience box. It is not a
              financial education course, a budgeting tool, or a traditional
              card game. It is an immersive, thoughtfully designed experience
              that combines conversation, discovery, reflection and interactive
              activities.
            </p>
          </div>
          <CtaLink href={experienceHref} tone="on-light" className="mt-10">
            Discover the experience
          </CtaLink>
        </div>
        <StudyFigure
          label="A letter, unsealed"
          className="lg:col-span-4 lg:col-start-9"
          mediaClassName="aspect-[3/4]"
        >
          <LetterStudy />
        </StudyFigure>
      </div>
    </article>
  );
}
