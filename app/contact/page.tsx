import type { Metadata } from "next";
import { EnvelopeStudy, StudyFigure } from "@/components/studies";
import { instagramUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Follow MONEY on Instagram for the opening of the experience.",
};

export default function ContactPage() {
  return (
    <article className="bg-ivory py-28 sm:py-36">
      <div className="shell grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="kicker text-muted">Contact</p>
          <h1 className="display mt-6 max-w-3xl text-ink">
            Follow the opening.
          </h1>
          <div className="measure mt-8 space-y-5 text-base leading-[1.75] text-muted">
            <p>
              MONEY is preparing its first experience for couples. Instagram is
              where the opening will be shared.
            </p>
            <p>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="link-line text-ink"
                aria-label="Instagram (opens in a new tab)"
              >
                Instagram
              </a>
            </p>
          </div>
        </div>
        <StudyFigure
          label="Sealed envelopes"
          className="lg:col-span-4 lg:col-start-9"
          mediaClassName="aspect-[5/4]"
        >
          <EnvelopeStudy />
        </StudyFigure>
      </div>
    </article>
  );
}
