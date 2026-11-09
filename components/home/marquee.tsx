const items = [
  "The markets are the common language",
  "The people are the product",
  "Traders",
  "Markets",
  "Business",
  "Events",
  "Share your process, not just your prediction",
] as const;

export function HeroMarquee() {
  const row = items.map((text) => (
    <span key={text} className="hero-marquee-item">
      <span className="hero-marquee-dot" />
      {text}
    </span>
  ));

  return (
    <section
      aria-label="The club, in one line"
      className="relative overflow-hidden border-y border-white/15 bg-ink"
    >
      <div className="hero-marquee-mask">
        <div className="hero-marquee-track">
          <div className="hero-marquee-row">{row}</div>
          <div className="hero-marquee-row" aria-hidden>
            {items.map((text) => (
              <span key={`dup-${text}`} className="hero-marquee-item">
                <span className="hero-marquee-dot" />
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
