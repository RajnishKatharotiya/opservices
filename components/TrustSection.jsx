const signals = [
  {
    value: "Hybrid",
    label: "Positioned for mixed estates",
    note: "Local systems, colocation, AWS, routing, and firewall work in one story."
  },
  {
    value: "Scoped",
    label: "Priced by outcome",
    note: "Projects are easier to approve when scope, deliverables, and price bands are visible."
  },
  {
    value: "Proof",
    label: "Documentation sells trust",
    note: "Diagrams, risk registers, runbooks, and reports make the work feel controlled."
  }
];

export default function TrustSection() {
  return (
    <section className="section trust-section" aria-label="Why this is useful">
      <div className="section-heading compact">
        <p className="eyebrow">Built from the business plan</p>
        <h2>A quieter, more credible B2B buying experience.</h2>
        <p>
          The redesign emphasizes clarity, risk reduction, concrete deliverables,
          and transparent package math. That is the right tone for buyers
          evaluating production infrastructure work.
        </p>
      </div>
      <div className="trust-grid">
        {signals.map((signal) => (
          <article className="trust-tile" key={signal.label}>
            <strong>{signal.value}</strong>
            <h3>{signal.label}</h3>
            <p>{signal.note}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
