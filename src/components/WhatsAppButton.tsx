import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";
export default function WhatsAppButton({
  label = "Book us on WhatsApp",
}: {
  label?: string;
}) {
  return (
    <a
      className="btn btn-whatsapp"
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noreferrer"
    >
      <MessageCircle size={17} strokeWidth={1.8} />
      {label}
    </a>
  );
}

