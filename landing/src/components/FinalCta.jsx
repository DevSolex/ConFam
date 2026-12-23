import { WHATSAPP_URL } from "../site.js";

export default function FinalCta() {
  return (
    <section
      className="section cta-band"
      id="contact"
      aria-labelledby="cta-heading"
    >
      <div className="contain">
        <div className="cta-inner">

          <div className="cta-text">
            <h2 id="cta-heading">
              We're building ConFam with online vendors.
            </h2>
            <p>
              We want to hear from vendors who manage their businesses through
              WhatsApp and Instagram. Join us as we prepare for early testing
              and help shape a better way to manage your business.
            </p>
          </div>

          <div className="cta-actions">
            <a
              className="btn btn-cream btn-lg"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Talk to us on WhatsApp
            </a>
            <a
              className="btn btn-outline-cream"
              href="#how-it-works"
            >
              See how it works
            </a>
            <p className="cta-reassurance">
              Free for vendors joining early
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
