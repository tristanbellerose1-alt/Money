import { frame } from "@/lib/site";

const terms = [
  {
    title: "Membership",
    body: "Private community. Market discussions, trading rooms, member profiles.",
  },
  {
    title: "Events",
    body: "Access to private gatherings and member events.",
  },
  {
    title: "Network",
    body: "Connect with traders, founders and market professionals.",
  },
  {
    title: "Opportunities",
    body: "Collaborations, introductions and business relationships.",
  },
] as const;

export function Membership() {
  return (
    <section id="membership" className="bg-ivory py-20 sm:py-28">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          Membership
        </p>
        <h2 className="mt-5 max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[2.35rem] xl:text-[2.55rem]">
          How the club works.
        </h2>
        <ul className="mt-12 border-t border-ink/10">
          {terms.map((item, index) => (
            <li
              key={item.title}
              className="grid grid-cols-[3rem_1fr] gap-x-4 border-b border-ink/10 py-7 sm:grid-cols-[5.5rem_minmax(0,14rem)_1fr] sm:gap-x-8 sm:py-8"
            >
              <span className="font-mono text-[13px] tabular-nums text-orange">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">{item.title}</h3>
              <p className="col-start-2 mt-2 max-w-xl text-[15px] leading-[1.7] text-muted sm:col-start-3 sm:mt-0">
                {item.body}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-[15px] leading-7 text-ink">Applications open periodically.</p>
      </div>
    </section>
  );
}
