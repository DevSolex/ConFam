import { WHATSAPP_URL } from "../site.js";

export default function AnnouncementBar() {
  return (
    <div
      style={{
        background: "var(--forest)",
        color: "rgba(255,255,255,0.9)",
        textAlign: "center",
        padding: "0.6rem 1.25rem",
        fontSize: "0.85rem",
        fontWeight: 500,
      }}
      role="banner"
    >
      ConFam is in early development.{" "}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          color: "#7ee8a8",
          fontWeight: 700,
          textDecoration: "underline",
          textUnderlineOffset: "3px",
        }}
      >
        Join the waitlist →
      </a>
    </div>
  );
}
