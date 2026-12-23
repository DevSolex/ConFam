import { WHATSAPP_URL } from "../site.js";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="contain">
        <div className="hero-inner">

          {/* Text */}
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-dot" aria-hidden="true"></span>
              Now in early development
            </div>

            <h1>
              Your online business,{" "}
              <em>easier to manage.</em>
            </h1>

            <p className="hero-lead">
              Manage customer orders, payments and business records without
              losing track of the conversations that keep your business running.
            </p>

            <div className="hero-actions">
              <a
                className="btn btn-primary btn-lg"
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                Get early access
              </a>
              <a className="btn btn-outline btn-lg" href="#how-it-works">
                See how it works
              </a>
            </div>

            <p className="hero-note">
              Free for vendors joining early. No credit card needed.
            </p>
          </div>

          {/* Visual */}
          <div className="hero-visual">
            <div className="hero-phone-wrap">
              {/* Floating card — top right */}
              <div className="hero-float-card card-top" aria-hidden="true">
                <div className="hfc-label">Today's orders</div>
                <div className="hfc-value">12</div>
                <div className="hfc-sub">3 awaiting payment</div>
                <div className="hfc-badge">Updated just now</div>
              </div>

              {/* Phone screen */}
              <div className="hero-phone-bg" aria-label="ConFam chat interface example" role="img">
                <div className="phone-screen">
                  <div className="phone-header">
                    <div className="phone-avatar" aria-hidden="true">CF</div>
                    <div>
                      <div className="phone-name">ConFam</div>
                      <div className="phone-status">Managing your orders</div>
                    </div>
                  </div>

                  <div className="phone-msgs">
                    <div className="phone-msg sent">
                      I need to check who hasn't paid yet
                    </div>
                    <div className="phone-msg recv">
                      <div className="msg-title">3 pending payments</div>
                      Amaka — Ankara set · ₦8,500<br />
                      Tunde — 2 joggers · ₦12,000<br />
                      Chisom — Lace fabric · ₦6,200
                    </div>
                    <div className="phone-msg sent">
                      Send Amaka a reminder
                    </div>
                    <div className="phone-msg recv">
                      <div className="msg-title">Done</div>
                      Reminder sent to Amaka.
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating card — bottom left */}
              <div className="hero-float-card card-bottom" aria-hidden="true">
                <div className="hfc-label">This week</div>
                <div className="hfc-value">₦84,500</div>
                <div className="hfc-sub">23 completed orders</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
