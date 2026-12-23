// "Built on" — honest about the technology stack, no inflated claims

const rails = [
  { name: "WhatsApp", detail: "Business messaging" },
  { name: "Paystack",  detail: "Card and bank payments" },
  { name: "Nigeria",   detail: "NGN · first market" },
  { name: "Ghana",     detail: "GHS · also supported" },
];

export default function BuiltOn() {
  return (
    <section
      className="section"
      id="built-on"
      style={{ paddingBlock: "3rem" }}
      aria-labelledby="built-on-heading"
    >
      <div className="contain">
        <p
          id="built-on-heading"
          style={{
            fontSize: "0.78rem",
            fontWeight: 700,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--ink-faint)",
            textAlign: "center",
            marginBottom: "1.5rem",
          }}
        >
          Built for vendors in
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            justifyContent: "center",
          }}
          role="list"
          aria-label="Supported platforms and markets"
        >
          {rails.map(({ name, detail }) => (
            <div
              key={name}
              role="listitem"
              style={{
                background: "var(--white)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "0.6rem 1.2rem",
                display: "flex",
                alignItems: "center",
                gap: "0.6rem",
                boxShadow: "var(--shadow-xs)",
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "var(--accent)",
                  flexShrink: 0,
                }}
              />
              <span
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: "0.9rem",
                  color: "var(--ink)",
                }}
              >
                {name}
              </span>
              <span
                style={{
                  borderLeft: "1px solid var(--border)",
                  paddingLeft: "0.6rem",
                  fontSize: "0.8rem",
                  color: "var(--ink-faint)",
                }}
              >
                {detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
