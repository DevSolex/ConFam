import {
  ChatIcon,
  ShieldCheckIcon,
  LedgerIcon,
  BellIcon,
  LinkIcon,
  CardIcon,
} from "./icons.jsx";

/*
  Only features confirmed in the actual ConFam codebase are listed here.
  Payment link creation, Paystack checkout, ledger recording and WhatsApp
  notifications are all implemented. Order/customer management UI is in
  development and is described in forward-looking but honest terms.
*/
const features = [
  {
    Icon: LinkIcon,
    title: "Payment links",
    body:
      "Create a one-time payment link for each sale and share it with your customer. Each link is for one order only and expires after use.",
  },
  {
    Icon: CardIcon,
    title: "Card and bank transfer checkout",
    body:
      "Customers pay through a secure Paystack checkout page — by card or bank transfer. No new account needed for them.",
  },
  {
    Icon: LedgerIcon,
    title: "Sales ledger",
    body:
      "Every confirmed payment is recorded permanently. Request a summary of your sales whenever you need it.",
  },
  {
    Icon: BellIcon,
    title: "Payment notifications",
    body:
      "Receive a notification the moment a payment is confirmed. No need to keep checking your bank account manually.",
  },
  {
    Icon: ShieldCheckIcon,
    title: "Verified payouts",
    body:
      "Payments settle directly to your verified bank account. ConFam never holds your money.",
  },
  {
    Icon: ChatIcon,
    title: "WhatsApp-based workflow",
    body:
      "Manage your business through the same WhatsApp number you already use. No separate dashboard to log into.",
  },
];

export default function WhatYouGet() {
  return (
    <section className="section" id="features" aria-labelledby="features-heading">
      <div className="contain">
        <span className="eyebrow">Features</span>
        <h2 className="section-title" id="features-heading">
          Tools that work the way you do.
        </h2>
        <p className="section-lead" style={{ marginBottom: "0" }}>
          ConFam is built around the real needs of online vendors. Here is what
          the product currently supports.
        </p>

        <div className="features-grid">
          {features.map(({ Icon, title, body }) => (
            <div className="feature-card" key={title}>
              <div className="feature-icon" aria-hidden="true">
                <Icon />
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
