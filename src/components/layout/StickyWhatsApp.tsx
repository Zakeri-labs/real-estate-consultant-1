import { MessageCircle } from "lucide-react";
import { waLink } from "@/data/site";

export function StickyWhatsApp() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp"
      className="fixed bottom-20 md:bottom-6 end-5 z-30 flex items-center justify-center size-14 rounded-full bg-[#25D366] text-white shadow-elevated pulse-glow hover:scale-110 transition"
    >
      <MessageCircle className="size-7" fill="currentColor" />
    </a>
  );
}
