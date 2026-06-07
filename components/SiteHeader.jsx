const links = [
  { href: "#catalog", label: "Catalog" },
  { href: "#bundles", label: "Bundles" },
  { href: "#region", label: "Region" },
  { href: "#quote", label: "Quote" }
];

export default function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#top" aria-label="OnPrem Services home">
        <span className="brand-mark">OS</span>
        <span>
          <strong>OnPrem Services</strong>
          <small>Secure hybrid edge + cloud</small>
        </span>
      </a>
      <nav aria-label="Primary navigation">
        {links.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
        <a className="nav-cta" href="#quote">
          Start assessment
        </a>
      </nav>
    </header>
  );
}
