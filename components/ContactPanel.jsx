"use client";

import { useMemo, useState } from "react";
import { bundles, services } from "@/data/catalog";
import { bundleMath, formatCurrency, priceLabel } from "@/components/formatters";

export default function ContactPanel() {
  const [selectedServiceIds, setSelectedServiceIds] = useState([
    "hybrid-readiness"
  ]);
  const [selectedBundleId, setSelectedBundleId] = useState("");
  const [copied, setCopied] = useState(false);

  const selectedServices = useMemo(
    () =>
      selectedServiceIds
        .map((id) => services.find((service) => service.id === id))
        .filter(Boolean),
    [selectedServiceIds]
  );

  const oneTimeTotal = selectedServices
    .filter((service) => service.priceUnit !== "month")
    .reduce((sum, service) => sum + service.launchPrice, 0);

  const monthlyTotal = selectedServices
    .filter((service) => service.priceUnit === "month")
    .reduce((sum, service) => sum + service.launchPrice, 0);

  const selectedBundle = bundles.find((bundle) => bundle.id === selectedBundleId);
  const selectedBundleMath = selectedBundle
    ? bundleMath(selectedBundle, services)
    : null;

  function toggleService(id) {
    setSelectedBundleId("");
    setCopied(false);
    setSelectedServiceIds((current) =>
      current.includes(id)
        ? current.filter((serviceId) => serviceId !== id)
        : [...current, id]
    );
  }

  function chooseBundle(id) {
    const bundle = bundles.find((item) => item.id === id);
    setSelectedBundleId(id);
    setCopied(false);
    setSelectedServiceIds(bundle.serviceIds);
  }

  async function copySummary() {
    const lines = [
      "OnPrem Services quote request",
      selectedBundle ? `Bundle: ${selectedBundle.name}` : "Custom service mix",
      "",
      ...selectedServices.map(
        (service) => `- ${service.name}: ${priceLabel(service)}`
      ),
      "",
      selectedBundle
        ? `Bundle price: ${formatCurrency(selectedBundle.bundlePrice)}`
        : `Estimated one-time total: ${formatCurrency(oneTimeTotal)}`,
      selectedBundleMath
        ? `Individual total: ${formatCurrency(selectedBundleMath.individualTotal)}`
        : monthlyTotal
          ? `Estimated monthly total: ${formatCurrency(monthlyTotal)}/mo`
          : ""
    ].filter(Boolean);

    await navigator.clipboard.writeText(lines.join("\n"));
    setCopied(true);
  }

  return (
    <section className="section contact-section" id="quote">
      <div className="quote-builder">
        <div className="quote-copy">
          <p className="eyebrow">Request builder</p>
          <h2>Build a quote-ready summary before you talk to a buyer.</h2>
          <p>
            Pick a bundle or mix individual services. The totals are calculated
            from the same persistent catalog prices used across the site.
          </p>
          <div className="bundle-picker" aria-label="Quick bundle picker">
            {bundles.map((bundle) => (
              <button
                className={selectedBundleId === bundle.id ? "active" : ""}
                key={bundle.id}
                type="button"
                onClick={() => chooseBundle(bundle.id)}
              >
                {bundle.name}
              </button>
            ))}
          </div>
        </div>

        <div className="selector-panel">
          <h3>Select services</h3>
          <div className="service-selector">
            {services.map((service) => (
              <label key={service.id}>
                <input
                  checked={selectedServiceIds.includes(service.id)}
                  type="checkbox"
                  onChange={() => toggleService(service.id)}
                />
                <span>
                  <strong>{service.name}</strong>
                  <small>{priceLabel(service)}</small>
                </span>
              </label>
            ))}
          </div>
        </div>

        <aside className="quote-summary" aria-live="polite">
          <span className="summary-label">
            {selectedBundle ? "Bundle estimate" : "Custom estimate"}
          </span>
          <h3>{selectedBundle ? selectedBundle.name : "Selected services"}</h3>
          {selectedBundle && selectedBundleMath ? (
            <div className="summary-math">
              <div>
                <span>Individual total</span>
                <strong>{formatCurrency(selectedBundleMath.individualTotal)}</strong>
              </div>
              <div>
                <span>Bundle price</span>
                <strong>{formatCurrency(selectedBundle.bundlePrice)}</strong>
              </div>
              <div>
                <span>Savings</span>
                <strong>{formatCurrency(selectedBundleMath.savings)}</strong>
              </div>
            </div>
          ) : (
            <div className="summary-math">
              <div>
                <span>One-time estimate</span>
                <strong>{formatCurrency(oneTimeTotal)}</strong>
              </div>
              <div>
                <span>Monthly estimate</span>
                <strong>{formatCurrency(monthlyTotal)}/mo</strong>
              </div>
            </div>
          )}
          <p>
            Third-party AWS, colocation, carrier, hardware, cross-connect, and
            licensing costs stay separate from engineering fees.
          </p>
          <button className="button button-primary" type="button" onClick={copySummary}>
            {copied ? "Summary copied" : "Copy request summary"}
          </button>
          <a
            className="button button-ghost"
            href="mailto:hello@onprem.services?subject=Hybrid%20Infrastructure%20Quote%20Request"
          >
            Email quote request
          </a>
        </aside>
      </div>
    </section>
  );
}
