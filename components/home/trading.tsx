import { frame } from "@/lib/site";

const rooms = [
  "Market rooms",
  "Trade ideas",
  "Charts",
  "Journals",
  "Post-trade reviews",
  "Macro discussions",
  "Watchlists",
  "Voice rooms",
] as const;

const fields = [
  { label: "Thesis", body: "Why the idea exists, in the trader’s own words." },
  { label: "Entry", body: "The condition that would open the trade. Not a tip." },
  { label: "Invalidation", body: "The point where the idea is wrong." },
  { label: "Risk", body: "Size and loss, defined before the order." },
  { label: "Management", body: "How the trade is handled if it moves." },
  { label: "Post-trade review", body: "What was planned, what was done, what changes." },
] as const;

export function Trading() {
  return (
    <section id="trading" className="bg-paper py-20 sm:py-28">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          Trading
        </p>
        <h2 className="mt-5 max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[2.35rem] xl:text-[2.55rem]">
          Trade together. Think independently.
        </h2>
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-muted sm:text-base">
          Share your process, not just your prediction. MONEY is not a signal service.
        </p>

        <div className="mt-14 border border-ink/15 bg-ivory">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/10 px-5 py-3">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
              A member note — example format
            </p>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink">
              Not a recommendation
            </p>
          </div>
          <div className="grid lg:grid-cols-[16rem_minmax(0,1fr)]">
            <ul className="border-b border-ink/10 lg:border-b-0 lg:border-r">
              {rooms.map((room) => (
                <li
                  key={room}
                  className={`border-b border-ink/10 px-5 py-3 text-sm last:border-b-0 ${
                    room === "Trade ideas" ? "bg-orange text-ink" : "text-ink"
                  }`}
                >
                  {room}
                </li>
              ))}
            </ul>
            <div className="px-5 py-6 sm:px-8 sm:py-8">
              <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                Futures desk
              </p>
              <p className="mt-3 font-serif text-4xl tracking-[-0.03em] text-ink">ES — SHORT</p>
              <p className="mt-3 max-w-lg text-sm leading-6 text-muted">
                An illustration of how a member might write a trade. It is not a
                live idea, not a signal, and not an invitation to take a position.
              </p>
              <dl className="mt-8 border-t border-ink/10">
                {fields.map((field) => (
                  <div
                    key={field.label}
                    className="grid gap-1 border-b border-ink/10 py-4 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6"
                  >
                    <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                      {field.label}
                    </dt>
                    <dd className="text-[15px] leading-7 text-ink">{field.body}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
