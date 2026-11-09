import type { Metadata } from "next";
import Link from "next/link";
import { frame } from "@/lib/site";

export const metadata: Metadata = {
  title: "Founders",
  description:
    "MONEY was founded by two traders who wanted a serious place to exchange ideas, build relationships and create opportunities beyond the chart.",
};

export default function AboutPage() {
  return (
    <article className="bg-ivory pt-28 pb-24">
      <div className={frame}>
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
          Founders
        </p>
        <h1 className="mt-5 max-w-3xl text-[1.85rem] font-semibold leading-[1.15] tracking-tight text-ink sm:text-[2.55rem]">
          Built by traders. Built for traders.
        </h1>
        <div className="mt-8 max-w-2xl space-y-4 text-[15px] leading-[1.75] text-muted sm:text-base">
          <p>
            Founded by two traders with different paths but the same obsession: the markets.
          </p>
          <p>
            One is building toward becoming a consistently profitable trader. The
            other is already trading with a funded account.
          </p>
          <p>
            We built MONEY because we wanted something we couldn&apos;t find: a
            serious place where traders could exchange ideas, build relationships
            and create opportunities beyond the chart.
          </p>
        </div>
        <Link href="/#founders" className="pill pill-ink mt-10">
          Back to the club
        </Link>
      </div>
    </article>
  );
}
