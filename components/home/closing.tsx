import { Logo } from "@/components/logo";
import { WaitlistForm } from "@/components/waitlist-form";
import { frame } from "@/lib/site";

export function Closing() {
  return (
    <section id="waitlist" className="bg-ink py-20 text-ivory sm:py-28">
      <div className={frame}>
        <Logo />
        <h2 className="mt-10 max-w-3xl font-serif text-[2.4rem] font-normal leading-[1.08] tracking-[-0.03em] sm:text-[3.1rem]">
          The next trade starts with the right people.
        </h2>
        <p className="mt-6 text-[15px] text-mist sm:text-base">Join the founding list.</p>
        <div className="mt-10">
          <WaitlistForm />
        </div>
      </div>
    </section>
  );
}
