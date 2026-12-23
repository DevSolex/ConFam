const steps = [
  {
    num: "01",
    title: "Connect with your customers",
    body:
      "Keep selling through WhatsApp and Instagram the way you already do. ConFam connects to your existing sales conversations so there is nothing new for your customers to learn.",
  },
  {
    num: "02",
    title: "Organise orders and payments",
    body:
      "Track which orders are pending, which customers have paid and which ones need a follow-up — all in one place instead of across dozens of chats.",
  },
  {
    num: "03",
    title: "Keep better business records",
    body:
      "Every confirmed sale is recorded properly. Get a clear summary of your sales history when you need it, without digging through notebooks or spreadsheets.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section section-alt" id="how-it-works" aria-labelledby="how-heading">
      <div className="contain" style={{ textAlign: "center" }}>
        <span className="eyebrow" style={{ display: "inline-flex", margin: "0 auto 0" }}>
          How it works
        </span>
        <h2 className="section-title centered" id="how-heading">
          Simple steps to a better-managed business.
        </h2>
        <p className="section-lead centered">
          No complicated setup. No new habits to build. ConFam fits around the
          way you already run your business.
        </p>

        <div className="steps-row" role="list">
          {steps.map(({ num, title, body }) => (
            <div className="step" key={num} role="listitem">
              <div className="step-number" aria-hidden="true">{num}</div>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
