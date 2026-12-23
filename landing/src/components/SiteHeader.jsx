import { useState } from "react";
import { WHATSAPP_URL } from "../site.js";

const NAV_LINKS = [
  { href: "#top",          label: "Home" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#features",     label: "Features" },
  { href: "#about",        label: "About" },
  { href: "#contact",      label: "Contact" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="site-header">
      <div className="contain" style={{ position: "relative" }}>
        <div className="nav">
          {/* Logo */}
          <a className="nav-logo" href="#top" onClick={close}>
            <img
              src="/assets/img/confam logo.png"
              alt=""
              aria-hidden="true"
              width="36"
              height="36"
            />
            <span className="nav-wordmark">
              Con<span>Fam</span>
            </span>
          </a>

          {/* Desktop nav links */}
          <ul className="nav-links" role="list" aria-label="Primary navigation">
            {NAV_LINKS.map(({ href, label }) => (
              <li key={href}>
                <a href={href}>{label}</a>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="nav-cta">
            <a
              className="btn btn-primary btn-sm"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get early access
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="nav-toggle"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile drawer */}
        {open && (
          <div
            id="mobile-nav"
            style={{
              position: "absolute",
              top: "100%",
              left: 0,
              right: 0,
              background: "var(--white)",
              borderBottom: "1px solid var(--border)",
              boxShadow: "var(--shadow-md)",
              zIndex: 99,
              padding: "0.5rem 1.25rem 1.25rem",
            }}
          >
            <ul
              role="list"
              style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 0 }}
            >
              {NAV_LINKS.map(({ href, label }) => (
                <li key={href}>
                  <a
                    href={href}
                    onClick={close}
                    style={{
                      display: "block",
                      padding: "0.7rem 0.5rem",
                      color: "var(--ink-soft)",
                      fontWeight: 500,
                      textDecoration: "none",
                      fontSize: "0.95rem",
                      borderBottom: "1px solid var(--border)",
                    }}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: "1rem" }}>
              <a
                className="btn btn-primary"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                style={{ width: "100%", justifyContent: "center" }}
              >
                Get early access
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
