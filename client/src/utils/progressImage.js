// Draws a member's progress report (weight chart, attendance and BMI) on a canvas
// and gives it back as a PNG file
import logoSrc from "../assets/logo.png";
import { loadImage } from "./cardImage.js";
import { date } from "./format.js";
import { memberCode } from "./memberCode.js";

const W = 1080; // image width
const H = 1990; // image height
const PAD = 60; // space on the left and right
const ORANGE = "#f97316";

// Same BMI groups as the BMI card on the progress page
function bmiStatus(bmi) {
  if (bmi < 18.5) return { text: "Underweight", color: "#3b82f6" };
  if (bmi < 25) return { text: "Normal", color: "#22c55e" };
  if (bmi < 30) return { text: "Overweight", color: "#f97316" };
  return { text: "Obese", color: "#ef4444" };
}

// Section heading, returns the new y
function heading(ctx, text, y) {
  ctx.fillStyle = "#000000";
  ctx.font = "800 40px sans-serif";
  ctx.fillText(text, PAD, y);
  return y + 30;
}

// Line chart of the weight records
function drawWeight(ctx, records, y) {
  const left = PAD + 90; // room for the kg labels
  const right = W - PAD;
  const top = y + 20;
  const bottom = y + 380;
  const weights = records.map((r) => r.weight);
  const min = Math.floor(Math.min(...weights)) - 1;
  const max = Math.ceil(Math.max(...weights)) + 1;
  const yOf = (w) => bottom - ((w - min) / (max - min)) * (bottom - top);
  const xOf = (i) => (records.length === 1 ? (left + right) / 2 : left + (i / (records.length - 1)) * (right - left));

  // Grid lines with kg labels
  ctx.font = "24px sans-serif";
  ctx.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    const w = min + ((max - min) * i) / 4;
    const gy = yOf(w);
    ctx.strokeStyle = "#e5e7eb";
    ctx.beginPath();
    ctx.moveTo(left, gy);
    ctx.lineTo(right, gy);
    ctx.stroke();
    ctx.fillStyle = "#6b7280";
    ctx.fillText(w.toFixed(1) + " kg", PAD, gy + 8);
  }

  // The line
  ctx.strokeStyle = ORANGE;
  ctx.lineWidth = 5;
  ctx.beginPath();
  records.forEach((r, i) => (i === 0 ? ctx.moveTo(xOf(i), yOf(r.weight)) : ctx.lineTo(xOf(i), yOf(r.weight))));
  ctx.stroke();

  // Dots and the dates under the first and last record
  records.forEach((r, i) => {
    ctx.fillStyle = ORANGE;
    ctx.beginPath();
    ctx.arc(xOf(i), yOf(r.weight), 9, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = "#6b7280";
  ctx.fillText(date(records[0].date), left, bottom + 40);
  if (records.length > 1) {
    const last = date(records[records.length - 1].date);
    ctx.fillText(last, right - ctx.measureText(last).width, bottom + 40);
  }
  return bottom + 90;
}

// Attendance calendar of the last 13 weeks, same as the progress page
function drawAttendance(ctx, visits, y) {
  const came = new Set(visits.map((c) => new Date(c).toDateString()));
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const start = new Date(today);
  start.setDate(today.getDate() - ((today.getDay() + 6) % 7) - 12 * 7);

  const size = 54; // one square
  const gap = 10;
  const left = PAD + 80; // room for the day names
  const top = y + 50; // room for the month names
  const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  ctx.font = "24px sans-serif";
  ctx.fillStyle = "#6b7280";
  dayNames.forEach((n, d) => ctx.fillText(n, PAD, top + d * (size + gap) + 36));

  let total = 0;
  for (let w = 0; w < 13; w++) {
    for (let d = 0; d < 7; d++) {
      const day = new Date(start);
      day.setDate(start.getDate() + w * 7 + d);
      if (day.getDate() === 1 || (w === 0 && d === 0)) {
        ctx.fillStyle = "#6b7280";
        ctx.fillText(day.toLocaleString("en", { month: "short" }), left + w * (size + gap), top - 16);
      }
      if (day > today) continue;
      const yes = came.has(day.toDateString());
      if (yes) total++;
      ctx.fillStyle = yes ? ORANGE : "#e5e7eb";
      ctx.beginPath();
      ctx.roundRect(left + w * (size + gap), top + d * (size + gap), size, size, 10);
      ctx.fill();
    }
  }

  const end = top + 7 * (size + gap) + 30;
  ctx.fillStyle = "#000000";
  ctx.font = "700 30px sans-serif";
  ctx.fillText(total + " days at the gym in the last 3 months", PAD, end);
  return end + 80;
}

// Latest BMI with the scale and the weight and height
function drawBmi(ctx, record, y) {
  const status = bmiStatus(record.bmi);
  ctx.fillStyle = status.color;
  ctx.font = "800 110px sans-serif";
  ctx.fillText(record.bmi, PAD, y + 100);
  const valueW = ctx.measureText(record.bmi).width;
  ctx.font = "700 44px sans-serif";
  ctx.fillText(status.text, PAD + valueW + 30, y + 95);

  // Scale from BMI 15 to 40 in 4 colour parts
  const barY = y + 150;
  const barW = W - PAD * 2;
  const parts = [
    [0, 0.14, "#3b82f6"],
    [0.14, 0.4, "#22c55e"],
    [0.4, 0.6, "#f97316"],
    [0.6, 1, "#ef4444"],
  ];
  parts.forEach(([from, to, color]) => {
    ctx.fillStyle = color;
    ctx.fillRect(PAD + from * barW, barY, (to - from) * barW, 24);
  });
  let pos = (record.bmi - 15) / 25;
  pos = Math.min(Math.max(pos, 0), 1);
  ctx.fillStyle = "#000000";
  ctx.fillRect(PAD + pos * barW - 5, barY - 14, 10, 52);
  ctx.font = "24px sans-serif";
  ctx.fillStyle = "#6b7280";
  [["18.5", 0.14], ["25", 0.4], ["30", 0.6]].forEach(([t, p]) => ctx.fillText(t, PAD + p * barW - 18, barY + 64));

  ctx.fillStyle = "#000000";
  ctx.font = "700 34px sans-serif";
  ctx.fillText("Weight: " + record.weight + " kg     Height: " + record.height + " cm", PAD, barY + 130);
}

export async function progressImage(member, records, visits) {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, H);

  // Orange top bar with the logo
  ctx.fillStyle = ORANGE;
  ctx.fillRect(0, 0, W, 170);
  const logo = await loadImage(logoSrc);
  const logoH = 120;
  const logoW = (logo.width / logo.height) * logoH;
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(PAD + logoW / 2, 85, 72, 0, Math.PI * 2);
  ctx.fill();
  ctx.drawImage(logo, PAD, 25, logoW, logoH);
  ctx.font = "italic 800 56px sans-serif";
  ctx.fillText("WARRIOR FITNESS", PAD + logoW + 50, 105);

  // Report heading and member
  ctx.fillStyle = "#000000";
  ctx.font = "800 52px sans-serif";
  ctx.fillText("Progress Report", PAD, 260);
  ctx.font = "34px sans-serif";
  ctx.fillStyle = "#4b5563";
  ctx.fillText(member.fullName + "  (" + memberCode(member.id) + ")", PAD, 315, W - PAD * 2);
  ctx.fillText("Date: " + date(new Date()), PAD, 362);

  let y = heading(ctx, "Weight Chart", 460);
  y = drawWeight(ctx, records, y);
  y = heading(ctx, "Attendance (last 3 months)", y);
  y = drawAttendance(ctx, visits, y);
  y = heading(ctx, "Current BMI", y);
  drawBmi(ctx, records[records.length - 1], y);

  // Thin orange bar at the bottom
  ctx.fillStyle = ORANGE;
  ctx.fillRect(0, H - 20, W, 20);

  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  return new File([blob], memberCode(member.id) + "-progress.png", { type: "image/png" });
}
