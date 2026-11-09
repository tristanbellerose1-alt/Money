import { frame } from "@/lib/site";

const profiles = [
  {
    index: "01",
    title: "The independent trader",
    body: "Trading on their own, looking for serious peers.",
  },
  {
    index: "02",
    title: "The funded trader",
    body: "Building consistency and looking to exchange with other funded traders.",
  },
  {
    index: "03",
    title: "The market professional",
    body: "Working professionally in markets and looking for a broader network.",
  },
  {
    index: "04",
    title: "The builder",
    body: "Entrepreneur, developer, analyst or founder building around finance.",
  },
] as const;

export function Trader() {
  return (
    <section id="trader" className="bg-ivory">
      <div className={`${frame} py-16 sm:py-20 lg:py-24 xl:py-28`}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          The trader
        </p>
        <h2 className="mt-6 max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[2.35rem] xl:text-[2.55rem]">
          Built for people who take the markets seriously.
        </h2>
        <ol className="mt-12 border-t border-ink/10 sm:mt-14">
          {profiles.map((item) => (
            <li
              key={item.index}
              className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-ink/10 py-7 sm:grid-cols-[5.5rem_minmax(0,18rem)_1fr] sm:gap-x-8 sm:py-8"
            >
              <span className="font-mono text-[13px] tabular-nums text-orange">{item.index}</span>
              <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                {item.title}
              </h3>
              <p className="col-start-2 mt-2 max-w-xl text-[15px] leading-[1.7] text-muted sm:col-start-3 sm:mt-0">
                {item.body}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
