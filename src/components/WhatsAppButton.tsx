import { MessageCircle } from "lucide-react";

export function WhatsAppButton() {
  const phone = "923001234567";
  const text = encodeURIComponent("Hi Express! I have a question about an order.");
  return (
    <a
      href={`https://wa.me/${phone}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-20 right-4 z-40 flex items-center gap-2 rounded-full bg-success px-4 py-3 text-sm font-semibold text-success-foreground shadow-lg transition-transform hover:scale-105 md:bottom-6 md:right-6"
    >
      <MessageCircle width={20} height={20} />
      <span className="hidden sm:inline">WhatsApp Support</span>
    </a>
  );
}
