// Promotional / visual section — the "why ConFam" story with a styled visual

export default function TrustSection() {
  return (
    <section className="section promo-band section-alt" id="why-confam" aria-labelledby="promo-heading">
      <div className="contain">
        <div className="promo-inner">

          {/* Visual — styled quote block since we have no photo yet */}
          <div className="promo-placeholder">
            <p className="promo-quote">
              "I know what I sold today. I know who has paid. I know who I need
              to follow up with. That's all I want."
            </p>
            <p className="promo-detail">
              The kind of clarity ConFam is designed to give every online vendor —
              without complicated software or extra work.
            </p>
          </div>

          {/* Text side */}
          <div className="promo-text">
            <span className="eyebrow">Why we built this</span>
            <h2 className="section-title" id="promo-heading">
              Managing a business shouldn't be harder than running one.
            </h2>
            <p className="section-lead" style={{ marginBottom: "1.5rem" }}>
              We talked to online vendors selling fashion, clothing and lifestyle
              products through WhatsApp and Instagram. The common story was the
              same: the selling part was fine. The admin was exhausting.
            </p>

            <ul className="promo-bullets" aria-label="ConFam's promises">
              <li>Know exactly which orders are pending at any point</li>
              <li>See which customers have paid and which haven't</li>
              <li>Keep proper sales records without manual effort</li>
              <li>Follow up with customers from one place</li>
              <li>Spend less time on admin and more time selling</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
