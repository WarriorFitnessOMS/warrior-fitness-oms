// Opens WhatsApp with a payment reminder for the member
import { reminderLink } from "../utils/whatsapp.js";

export default function WhatsAppButton({ member }) {
  return (
    <a
      href={reminderLink(member)}
      target="_blank"
      rel="noreferrer"
      className="rounded bg-green-600 px-2 py-1 text-xs font-semibold text-white hover:bg-green-500"
    >
      WhatsApp
    </a>
  );
}
