// Draws the member card on a canvas and gives it back as a PNG file
import QRCode from "qrcode";
import logoSrc from "../assets/logo.png";
import { date } from "./format.js";
import { memberCode } from "./memberCode.js";

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export async function cardImage(m) {
  // 1012 x 638 px = bank card shape at 300 dpi
  const W = 1012, H = 638, side = 360;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");

  // White card with an orange border
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "#f97316";
  ctx.fillRect(W - side, 0, side, H);
  ctx.lineWidth = 12;
  ctx.strokeStyle = "#f97316";
  ctx.strokeRect(6, 6, W - 12, H - 12);

  // Logo and gym name
  const logo = await loadImage(logoSrc);
  const logoH = 110;
  ctx.drawImage(logo, 50, 50, (logo.width / logo.height) * logoH, logoH);
  const textX = 60 + (logo.width / logo.height) * logoH;
  ctx.font = "italic 800 48px sans-serif";
  ctx.fillStyle = "#ea580c";
  ctx.fillText("WARRIOR", textX, 100);
  ctx.fillStyle = "#000000";
  ctx.fillText("FITNESS", textX, 150);

  // Member details
  ctx.fillStyle = "#000000";
  ctx.font = "800 44px sans-serif";
  ctx.fillText(m.fullName, 50, 400, W - side - 80);
  ctx.font = "32px sans-serif";
  ctx.fillStyle = "#4b5563";
  ctx.fillText("ID: " + memberCode(m.id), 50, 460);
  ctx.fillText("Phone: " + m.phone, 50, 505);
  ctx.fillText("Joined: " + date(m.joinDate), 50, 550);

  // QR code on the orange side
  const qr = await loadImage(await QRCode.toDataURL(memberCode(m.id), { width: 280, margin: 2 }));
  ctx.drawImage(qr, W - side + 40, 130, 280, 280);
  ctx.fillStyle = "#ffffff";
  ctx.font = "700 30px sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("SCAN TO CHECK IN", W - side / 2, 470);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  return new File([blob], memberCode(m.id) + "-card.png", { type: "image/png" });
}
