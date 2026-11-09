import { frame } from "@/lib/site";

const topics = [
  { title: "Collaborations", body: "Work that starts because two members trust each other." },
  { title: "Cofounders", body: "A person who sees the same problem from another desk." },
  { title: "Fintech", body: "Builders and traders in the same room." },
  { title: "Hiring", body: "Conversations that can become a role. Nothing is placed for you." },
  { title: "Partnerships", body: "Firms, tools and projects introduced by members." },
  { title: "Investment conversations", body: "A place to talk. Not a promise of capital." },
  { title: "Introductions", body: "A name, given carefully, when it is useful to both people." },
] as const;

export function Business() {
  return (
    <section id="business" className="bg-ivory py-20 sm:py-28">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          Business
        </p>
        <h2 className="mt-5 max-w-4xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[2.35rem] xl:text-[2.55rem]">
          Markets create opportunities. People create businesses.
        </h2>
        <p className="mt-6 max-w-2xl text-[15px] leading-[1.75] text-muted sm:text-base">
          A place to meet people you would probably never meet otherwise. The
          club does not guarantee a deal, a hire, a partner or capital.
        </p>
        <ul className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {topics.map((item) => (
            <li key={item.title} className="border-t border-ink/15 pt-6">
              <h3 className="text-lg font-semibold tracking-tight text-ink">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-[1.7] text-muted">{item.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
