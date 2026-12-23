// Single source of truth for site-wide constants.
// Update values here; they propagate to every component automatically.

// WhatsApp business number: 07086303302 → international format for wa.me
export const WHATSAPP_NUMBER = "2347086303302";

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi ConFam, I'm an online vendor and I'd like to get early access."
)}`;

export const COMPANY_NAME = "ConFam";

// Public contact email
export const CONTACT_EMAIL = "thesolex7@gmail.com";
