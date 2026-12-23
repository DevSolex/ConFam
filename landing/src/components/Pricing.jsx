import { WHATSAPP_URL } from "../site.js";

// Pricing is intentionally simple — the product is in early development
// and no commercial pricing has been finalised.

export default function Pricing() {
  return (
    <section className="section" id="pricing" aria-labelledby="pricing-heading">
      <div className="contain" style={{ maxWidth: "680px" }}>
        <span className="eyebrow">Pricing</span>
        <h2 className="section-title" id="pricing-heading">
          Free for vendors joining early.
        </h2>
        <p className="section-lead" style={{ marginBottom: "2rem" }}>
          ConFam is free to use during our early testing period. We will work
          with early vendors to understand what fair pricing looks like before
          we introduce any charges.
        </p>

        <div
          style={{
            background: "var(--white)",
            border: "2px solid var(--forest)",
            borderRadius: "var(--radius-xl)",
            padding: "2.5rem",
            boxShadow: "var(--shadow-md)",
          }}
        >
          <div
            style={{
              display: "inline-block",
              background: "var(--forest)",
              color: "#fff",
              borderRadius: "999px",
              padding: "0.25rem 0.9rem",
              fontSize: "0.75rem",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              marginBottom: "1.1rem",
            }}
          >
            Early access
          </div>

          <div
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "clamp(2.2rem, 5vw, 3rem)",
              fontWeight: 800,
              color: "var(--ink)",
              lineHeight: 1,
              marginBottom: "0.4rem",
            }}
          >
            Free
          </div>
          <p style={{ color: "var(--ink-soft)", marginBottom: "1.75rem" }}>
            No charges during early testing. We will agree pricing with you
            before introducing any fees.
          </p>

          <ul
            style={{
              listStyle: "none",
              display: "flex",
              flexDirection: "column",
              gap: "0.65rem",
              marginBottom: "2rem",
            }}
            aria-label="What's included"
          >
            {[
              "Payment link creation per sale",
              "Card and bank transfer checkout via Paystack",
              "Payment confirmation notifications",
              "Sales ledger and records",
              "WhatsApp-based business management",
              "Direct settlement to your bank account",
            ].map((item) => (
              <li
                key={item}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "0.65rem",
                  fontSize: "0.95rem",
                  color: "var(--ink-soft)",
                }}
              >
                <span
                  style={{
                    color: "var(--forest)",
                    fontWeight: 700,
                    flexShrink: 0,
                    marginTop: "0.05rem",
                  }}
                  aria-hidden="true"
                >
                  ✓
                </span>
                {item}
              </li>
            ))}
          </ul>

          <a
            className="btn btn-primary btn-lg"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ width: "100%", justifyContent: "center" }}
          >
            Get early access
          </a>
        </div>
      </div>
    </section>
  );
}
