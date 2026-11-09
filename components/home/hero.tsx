import { clubHref, frame, waitlistHref } from "@/lib/site";

const marks = ["Traders", "Markets", "Business", "Events"] as const;

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" aria-hidden="true" fill="none">
      <path
        d="M3 8h10M9 4l4 4-4 4"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section id="hero" className="relative overflow-hidden bg-ink text-ivory">
      <div className={`relative z-10 ${frame}`}>
        <div className="grid grid-cols-1 items-center gap-14 py-28 sm:gap-16 sm:py-32 lg:min-h-[min(88vh,48rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.85fr)] lg:gap-20 lg:py-36">
          <div className="max-w-xl lg:max-w-none">
            <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-orange">
              Private trading club
            </p>
            <h1 className="mt-6 max-w-xl font-serif text-[2.75rem] font-normal leading-[1.05] tracking-[-0.03em] text-ivory sm:text-[3.4rem] lg:text-[4rem]">
              Where traders meet.
            </h1>
            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-mist sm:text-base">
              A private community for traders who want to trade better, build
              meaningful relationships and connect with people who share their
              ambition.
            </p>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a href={waitlistHref} className="pill group">
                <Arrow />
                Join the waitlist
              </a>
              <a
                href={clubHref}
                className="px-1 py-2 text-sm text-mist transition-colors hover:text-ivory"
              >
                Explore the club
              </a>
            </div>
            <p className="mt-12 text-[11px] font-medium uppercase tracking-[0.22em] text-mist">
              {marks.join(" · ")}
            </p>
          </div>
          <div className="flex min-w-0 items-center justify-center" aria-hidden>
            <p className="select-none text-center font-serif text-[clamp(12rem,28vw,22rem)] font-medium leading-none tracking-[-0.06em] text-orange/25">
              M
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
