import { MessageCircle } from "lucide-react";

export function FloatingWhatsApp() {
  return (
    <a
      aria-label="Contact Abubakar Abdulbasit on WhatsApp"
      className="floating-whatsapp"
      href="https://wa.me/2347026222049"
      rel="noopener noreferrer"
      target="_blank"
    >
      <span className="whatsapp-status-dot" aria-hidden="true" />
      <MessageCircle aria-hidden="true" size={17} strokeWidth={1.7} />
      <span>WhatsApp</span>
    </a>
  );
}
