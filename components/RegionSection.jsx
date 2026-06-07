import { hourlyRates, regions } from "@/data/catalog";

export default function RegionSection() {
  return (
    <section className="section region-section" id="region">
      <div className="region-copy">
        <p className="eyebrow">Launch region</p>
        <h2>Designed for Southern Ontario first, with remote architecture Canada-wide.</h2>
        <p>
          On-site work is focused around the GTA and nearby Ontario business
          corridors. Remote design, documentation, AWS, VPN, and BGP planning
          can support Canadian teams beyond the first service region.
        </p>
        <div className="region-tags" aria-label="Service regions">
          {regions.map((region) => (
            <span key={region}>{region}</span>
          ))}
        </div>
      </div>

      <div className="rates-panel">
        <h3>Ad hoc engineering rates</h3>
        {hourlyRates.map((rate) => (
          <div className="rate-row" key={rate.label}>
            <div>
              <strong>{rate.label}</strong>
              <span>{rate.note}</span>
            </div>
            <em>{rate.price}</em>
          </div>
        ))}
      </div>
    </section>
  );
}
