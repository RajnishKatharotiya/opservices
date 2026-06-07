"use client";

import { useMemo, useState } from "react";
import { bundles, services } from "@/data/catalog";
import { bundleMath, formatCurrency, priceLabel } from "@/components/formatters";

export default function BundleSection() {
  const [activeBundleId, setActiveBundleId] = useState(bundles[0].id);
  const activeBundle = bundles.find((bundle) => bundle.id === activeBundleId);

  const activeMath = useMemo(
    () => bundleMath(activeBundle, services),
    [activeBundle]
  );

  return (
    <section className="section bundle-section" id="bundles">
      <div className="section-heading">
        <p className="eyebrow">Bundle pricing</p>
        <h2>Discounted packages that make ordering feel obvious.</h2>
        <p>
          Bundles show the standalone total, bundled price, and savings on the
          same card so buyers can understand the value immediately.
        </p>
        <p className="pricing-note">
          When a bundle includes monthly care, the comparison counts the first
          month of care in the standalone total.
        </p>
      </div>

      <div className="bundle-layout">
        <div className="bundle-list" role="tablist" aria-label="Bundle options">
          {bundles.map((bundle) => {
            const math = bundleMath(bundle, services);
            const isActive = bundle.id === activeBundleId;

            return (
              <button
                aria-selected={isActive}
                className={`bundle-card ${isActive ? "active" : ""}`}
                key={bundle.id}
                role="tab"
                type="button"
                onClick={() => setActiveBundleId(bundle.id)}
              >
                <span className="bundle-card-header">
                  <strong className="bundle-name">{bundle.name}</strong>
                  <em className="savings-pill">Save {formatCurrency(math.savings)}</em>
                </span>
                <span>{bundle.tagline}</span>
                <span className="bundle-price-line">
                  <strong className="bundle-price">
                    {formatCurrency(bundle.bundlePrice)}
                  </strong>
                  <small>
                    Individual: {formatCurrency(math.individualTotal)}
                  </small>
                </span>
              </button>
            );
          })}
        </div>

        <article className="bundle-detail">
          <div className="bundle-detail-top">
            <div>
              <p className="eyebrow">Selected bundle</p>
              <h3>{activeBundle.name}</h3>
              <p>{activeBundle.bestFor}</p>
            </div>
            <div className="savings-badge">
              <span>You save</span>
              <strong>{formatCurrency(activeMath.savings)}</strong>
            </div>
          </div>

          <div className="comparison-panel">
            <div>
              <span>Purchased individually</span>
              <strong>{formatCurrency(activeMath.individualTotal)}</strong>
            </div>
            <div>
              <span>Bundle price</span>
              <strong>{formatCurrency(activeBundle.bundlePrice)}</strong>
            </div>
            <div>
              <span>Discount rate</span>
              <strong>
                {Math.round(
                  (activeMath.savings / activeMath.individualTotal) * 100
                )}
                %
              </strong>
            </div>
          </div>

          <div className="included-services">
            {activeMath.included.map((service) => (
              <div key={service.id}>
                <span>{service.name}</span>
                <strong>{priceLabel(service)}</strong>
              </div>
            ))}
          </div>

          <ul className="bundle-highlights">
            {activeBundle.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>

          <a className="button button-primary" href="#quote">
            Build request with this bundle
          </a>
        </article>
      </div>
    </section>
  );
}
