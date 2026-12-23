import { WHATSAPP_URL } from "../site.js";
import {
  ChatIcon,
  LedgerIcon,
  ShieldCheckIcon,
  BellIcon,
} from "./icons.jsx";

// Only features confirmed in the actual codebase
const cards = [
  {
    Icon: ChatIcon,
    title: "Built around how you already work",
    body:
      "ConFam works with the communication channels vendors already use. No new apps for your customers to install.",
  },
  {
    Icon: LedgerIcon,
    title: "Keep proper sales records",
    body:
      "Every confirmed payment creates a permanent record. Send yourself a summary of your sales whenever you need it.",
  },
  {
    Icon: ShieldCheckIcon,
    title: "Confirm payments properly",
    body:
      "ConFam helps you track which customers have paid and which orders are still pending — clearly and reliably.",
  },
  {
    Icon: BellIcon,
    title: "Stay on top of customer follow-ups",
    body:
      "Know which customers to follow up with and when, without digging through old chat conversations.",
  },
];

export default function WhyWeBuiltIt() {
  return (
    <section className="section" id="about" aria-labelledby="intro-heading">
      <div className="contain">
        <div className="intro-grid">

          {/* Cards side */}
          <div className="intro-cards">
            {cards.map(({ Icon, title, body }) => (
              <div className="intro-card" key={title}>
                <div className="intro-card-icon" aria-hidden="true">
                  <Icon />
                </div>
                <div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Text side */}
          <div>
            <span className="eyebrow">Introducing ConFam</span>
            <h2 className="section-title" id="intro-heading">
              Manage your online business without the stress.
            </h2>
            <p className="section-lead" style={{ marginBottom: "1.5rem" }}>
              ConFam is designed for online vendors who run their businesses
              through WhatsApp and Instagram. We want to bring important
              business activities — orders, payments and records — closer to
              where the sales conversations already happen.
            </p>
            <p className="section-lead" style={{ fontSize: "0.97rem" }}>
              We are preparing ConFam for early testing with real vendors.
              We want to build this together, with the people who will use it
              most.
            </p>
            <div style={{ marginTop: "2rem" }}>
              <a
                className="btn btn-primary"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Talk to us on WhatsApp
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
