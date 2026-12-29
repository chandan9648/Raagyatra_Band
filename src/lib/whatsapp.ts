export function getWhatsAppMessage() {
  return "Hello Team Raagyatra!\n\nI am interested in booking your band for an event.\n\nEvent Type:\nEvent Date:\nEvent Location:\n\nPlease share your availability and booking details.";
}
export function getWhatsAppUrl(message = getWhatsAppMessage()) {
  const number = (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, "");
  return number && !number.includes("X") ? `https://wa.me/${number}?text=${encodeURIComponent(message)}` : `https://wa.me/?text=${encodeURIComponent(message)}`;
}

