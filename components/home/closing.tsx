import { CtaLink } from "@/components/cta-link";
import { Reveal } from "@/components/reveal";
import { discoverHref } from "@/lib/site";

export function Closing() {
  return (
    <section className="bg-wine text-ivory">
      <div className="shell flex min-h-[72svh] flex-col justify-center py-24 sm:py-32">
        <Reveal>
          <span className="block h-px w-12 bg-rose" aria-hidden="true" />
          <h2 className="display-xl mt-8 max-w-5xl">
            Start a different kind of{" "}
            <em className="italic">conversation.</em>
          </h2>
          <div className="mt-10 flex flex-col items-start gap-8 sm:mt-12 lg:flex-row lg:items-end lg:justify-between">
            <p className="max-w-md text-base leading-[1.75] text-ivory/85 sm:text-lg">
              Because building a life together starts with understanding what
              matters to both of you.
            </p>
            <CtaLink href={discoverHref}>Discover MONEY</CtaLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
