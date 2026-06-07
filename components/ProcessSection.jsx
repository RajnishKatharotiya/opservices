const steps = [
  {
    title: "Assess",
    text: "Map topology, risks, dependencies, and the most valuable first fix."
  },
  {
    title: "Remediate",
    text: "Execute the scoped firewall, rack, AWS, BGP, or server work with rollback notes."
  },
  {
    title: "Stabilize",
    text: "Move into monitoring or co-managed care only after the environment is understandable."
  }
];

export default function ProcessSection() {
  return (
    <section className="section process-section">
      <div className="section-heading compact">
        <p className="eyebrow">Buyer journey</p>
        <h2>Assessment first, remediation second, optional care third.</h2>
      </div>
      <div className="process-rail">
        {steps.map((step, index) => (
          <article key={step.title}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
