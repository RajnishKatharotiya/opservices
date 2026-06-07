"use client";

import { useState } from "react";
import { priceLabel } from "@/components/formatters";

export default function ProductCard({ service }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="product-card">
      <div className="card-topline">
        <span>{service.eyebrow}</span>
        <span>{service.timeline}</span>
      </div>
      <h3>{service.name}</h3>
      <p>{service.summary}</p>
      <div className="price-row">
        <strong>{priceLabel(service)}</strong>
        <span>{service.priceBand}</span>
      </div>
      <ul className="chip-list" aria-label={`${service.name} deliverables`}>
        {service.deliverables.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <button
        className="inline-button"
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((current) => !current)}
      >
        {expanded ? "Hide buyer benefits" : "Show buyer benefits"}
      </button>
      {expanded && (
        <div className="expanded-panel">
          <p>{service.description}</p>
          <ul>
            {service.outcomes.map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}
