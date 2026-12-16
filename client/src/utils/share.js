// Save or share a PNG image (member card, workout plan, meal plan)
import { waNumber } from "./whatsapp.js";

// Save the image as a PNG file
export function download(file) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(file);
  a.download = file.name;
  a.click();
  URL.revokeObjectURL(a.href);
}

// Share the image. If the browser can not share files,
// download the image and open the WhatsApp chat so it can be attached.
// With no phone number, WhatsApp asks who to send it to.
export async function shareWhatsApp(file, phone, message) {
  if (navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file], text: message });
      return;
    } catch (err) {
      if (err.name === "AbortError") return; // closed the share menu
    }
  }
  download(file);
  window.open("https://wa.me/" + waNumber(phone) + "?text=" + encodeURIComponent(message), "_blank");
}
