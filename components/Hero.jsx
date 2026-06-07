export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-content">
        <p className="eyebrow">Canadian hybrid infrastructure specialist</p>
        <h1>Fortinet edge, racks, and AWS connectivity without MSP bloat.</h1>
        <p className="hero-copy">
          Productized infrastructure projects for businesses that need secure
          local systems, private cloud paths, clean documentation, and careful
          production changes.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#bundles">
            Compare bundles
          </a>
          <a className="button button-ghost" href="#catalog">
            View catalog
          </a>
        </div>
        <div className="hero-proof" aria-label="Business focus">
          <span>Fixed-scope SOWs</span>
          <span>GTA on-site work</span>
          <span>Canada-wide remote design</span>
        </div>
      </div>

      <aside className="hero-panel" aria-label="Hybrid infrastructure delivery model">
        <div className="panel-status">
          <span>Production change model</span>
          <strong>Scoped, tested, documented</strong>
        </div>
        <div className="topology-card">
          <div className="topology-node edge">
            <span>01</span>
            <strong>Fortinet edge</strong>
            <small>Rules, NAT, VPN, logging</small>
          </div>
          <div className="topology-line" />
          <div className="topology-node rack">
            <span>02</span>
            <strong>Rack + servers</strong>
            <small>Ports, OOB, validation</small>
          </div>
          <div className="topology-line" />
          <div className="topology-node aws">
            <span>03</span>
            <strong>AWS hybrid</strong>
            <small>VPN, DX, BGP, runbooks</small>
          </div>
        </div>
        <div className="panel-metrics">
          <div>
            <span>Launch assessment</span>
            <strong>CAD 2,500</strong>
          </div>
          <div>
            <span>First buyer path</span>
            <strong>Assess → remediate → care</strong>
          </div>
          <div>
            <span>Scope style</span>
            <strong>Per site / device / window</strong>
          </div>
        </div>
        <div className="handover-strip">
          <span>Diagrams</span>
          <span>Rollback</span>
          <span>Runbooks</span>
          <span>Reports</span>
        </div>
      </aside>
    </section>
  );
}
