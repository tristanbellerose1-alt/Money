const phrases = [
  "Conversation",
  "Discovery",
  "Reflection",
  "A future together",
];

export function Statement() {
  return (
    <section aria-label="What the experience holds" className="bg-stone">
      <ul className="shell flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-6">
        {phrases.map((phrase) => (
          <li
            key={phrase}
            className="kicker text-muted"
          >
            {phrase}
          </li>
        ))}
      </ul>
    </section>
  );
}
