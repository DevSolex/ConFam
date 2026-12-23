import { COMPANY_NAME } from "../site.js";

export function LegalHeader() {
  return (
    <header className="legal-header">
      <nav className="contain" aria-label="Primary">
        <a
          href="/"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            textDecoration: "none",
          }}
        >
          <img
            src="/assets/img/confam logo.png"
            alt=""
            aria-hidden="true"
            width="30"
            height="30"
            style={{ objectFit: "contain" }}
          />
          <span
            style={{
              fontFamily: "var(--font-heading)",
              fontWeight: 800,
              fontSize: "1.25rem",
              color: "var(--ink)",
              letterSpacing: "-0.03em",
            }}
          >
            ConFam
          </span>
        </a>
      </nav>
    </header>
  );
}

export function DraftBanner() {
  return (
    <p className="draft-banner">
      DRAFT — this document needs legal review before public launch.
    </p>
  );
}

export function LegalFooter() {
  return (
    <footer className="site-footer" style={{ paddingBlock: "1.5rem" }}>
      <div className="contain">
        <div className="footer-bottom" style={{ paddingTop: 0, borderTop: "none" }}>
          <p className="footer-legal-text">© {new Date().getFullYear()} {COMPANY_NAME}</p>
          <nav className="footer-legal-links" aria-label="Legal">
            <a href="/privacy">Privacy policy</a>
            <a href="/terms">Terms of service</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
