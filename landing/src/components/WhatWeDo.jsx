// "The problem" section — everyday challenges of online vendors

const problems = [
  {
    emoji: "💬",
    title: "Messages get buried",
    detail:
      "Customer enquiries come in through WhatsApp and Instagram at the same time. Important messages get lost between conversations.",
  },
  {
    emoji: "📦",
    title: "Hard to track pending orders",
    detail:
      "Without a central place to record orders, it's easy to forget which orders have been placed and which ones are still being processed.",
  },
  {
    emoji: "💸",
    title: "Difficult to confirm payments",
    detail:
      "Customers send transfer alerts that sometimes look similar. Manually checking your bank for each order takes a lot of time.",
  },
  {
    emoji: "🔁",
    title: "Following up takes too much effort",
    detail:
      "Remembering to follow up with customers who haven't completed their orders means searching through old chats constantly.",
  },
  {
    emoji: "📒",
    title: "Sales records kept manually",
    detail:
      "Many vendors still use notebooks or spreadsheets to track sales — a process that's slow, error-prone and hard to review.",
  },
];

export default function WhatWeDo() {
  return (
    <section className="section section-alt" id="what-we-do" aria-labelledby="problem-heading">
      <div className="contain">
        <div className="problem-grid">

          {/* Text side */}
          <div>
            <span className="eyebrow">The challenge</span>
            <h2 className="section-title" id="problem-heading">
              Running an online business through WhatsApp is harder than it should be.
            </h2>
            <p className="section-lead">
              Most online vendors manage their businesses across multiple chat
              conversations, manual records and memory. It works — until it
              doesn't.
            </p>

            <ul className="problem-list" aria-label="Common vendor challenges">
              {problems.map(({ emoji, title, detail }) => (
                <li className="problem-item" key={title}>
                  <div className="problem-icon" aria-hidden="true">{emoji}</div>
                  <div className="problem-text">
                    <strong>{title}</strong>
                    <span>{detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual side — stylised chat illustration */}
          <div className="problem-visual" aria-hidden="true">
            <div className="problem-label" style={{ marginBottom: "0.75rem", textAlign: "left" }}>
              A typical vendor's afternoon
            </div>
            <div className="problem-chat">
              <div className="pch them">
                Hi, please has my order been confirmed? I sent the alert earlier 🙏
              </div>
              <div className="pch me">
                Let me check... sorry I'll get back to you shortly
              </div>
              <div className="pch them unread">
                Still waiting to hear back about my order from last week
              </div>
              <div className="pch them">
                Is the Ankara set available in size 42?
              </div>
              <div className="pch them unread">
                How much for the joggers? Do you do delivery?
              </div>
              <div className="pch me">
                So sorry for the delay, let me sort everything out 😅
              </div>
            </div>
            <p className="problem-label">Sound familiar? ConFam is built to help.</p>
          </div>

        </div>
      </div>
    </section>
  );
}
