import { CtaLink } from "@/components/cta-link";
import { HeroStillLife } from "@/components/studies";
import { discoverHref, experienceHref } from "@/lib/site";

export function Hero() {
  return (
    <section className="bg-ink text-ivory">
      <div className="shell grid grid-cols-1 items-center gap-8 pb-16 pt-28 lg:min-h-[100svh] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:pb-20 lg:pt-32">
        <div className="contents max-w-3xl lg:block">
          <div className="hero-rise order-1 lg:order-none">
            <p className="kicker text-rose">For couples</p>
            <h1 className="display-xl mt-5 text-ivory lg:mt-6">
              Money is
              <br />
              <em className="italic text-rose">more than</em>
              <br />
              money.
            </h1>
          </div>
          <div className="hero-rise order-3 lg:order-none lg:mt-8">
            <p className="measure text-base leading-[1.7] text-mist sm:text-lg">
              Discover a different way to talk about money, understand each
              other and build a future together.
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ivory/80">
              A premium physical experience. Not a course, a budget, or a card
              game.
            </p>
            <div className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center lg:mt-10">
              <CtaLink href={experienceHref}>Discover the experience</CtaLink>
              <CtaLink href={discoverHref} variant="text">
                Explore MONEY
              </CtaLink>
            </div>
          </div>
        </div>

        <figure className="hero-rise hero-rise-late order-2 mx-auto w-full max-w-[34rem] lg:order-none lg:max-w-none">
          <div className="aspect-[5/4] sm:aspect-[4/5]">
            <HeroStillLife />
          </div>
          <figcaption className="mt-4 text-[0.68rem] uppercase tracking-[0.22em] text-mist">
            Object study
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
