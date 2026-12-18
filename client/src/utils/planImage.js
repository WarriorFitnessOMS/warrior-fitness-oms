// Draws a workout plan or meal plan on a canvas and gives it back as a PNG file
import logoSrc from "../assets/logo.png";
import { loadImage } from "./cardImage.js";
import { groupByDay, weightText } from "../pages/workouts/exercises.js";
import { mealLines } from "../pages/meals/mealLines.js";

const W = 1080; // image width
const PAD = 60; // space on the left and right

// Break a long text into lines that fit the width
function wrap(ctx, text, width) {
  const lines = [];
  let line = "";
  for (const word of String(text).split(" ")) {
    const test = line ? line + " " + word : word;
    if (ctx.measureText(test).width > width && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  lines.push(line);
  return lines;
}

// Orange top bar with the logo, then the plan heading and member
async function drawTop(ctx, heading, plan, member) {
  ctx.fillStyle = "#f97316";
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
  ctx.fillStyle = "#ffffff";
  ctx.fillText("WARRIOR FITNESS", PAD + logoW + 50, 105);

  let y = 250;
  ctx.fillStyle = "#000000";
  ctx.font = "800 48px sans-serif";
  ctx.fillText(heading, PAD, y);
  y += 60;
  ctx.font = "34px sans-serif";
  ctx.fillStyle = "#4b5563";
  if (member) {
    ctx.fillText("Member: " + member.fullName, PAD, y, W - PAD * 2);
    y += 48;
  }
  ctx.fillText(plan.common ? "Pre-configured plan" : "Custom plan", PAD, y);
  y += 70;
  ctx.fillStyle = "#ea580c";
  ctx.font = "800 40px sans-serif";
  ctx.fillText(plan.title, PAD, y, W - PAD * 2);
  return y + 40;
}

// One table row. cols = [{ text, x, width }]. Returns the new y.
function drawRow(ctx, cols, y, header) {
  ctx.font = header ? "700 28px sans-serif" : "28px sans-serif";
  const lines = cols.map((c) => wrap(ctx, c.text, c.width - 20));
  const h = Math.max(...lines.map((l) => l.length)) * 36 + 24;
  if (header) {
    ctx.fillStyle = "#f3f4f6";
    ctx.fillRect(PAD, y, W - PAD * 2, h);
  }
  ctx.strokeStyle = "#d1d5db";
  ctx.lineWidth = 2;
  cols.forEach((c, i) => {
    ctx.strokeRect(c.x, y, c.width, h);
    ctx.fillStyle = c.color || "#000000";
    if (c.bold && !header) ctx.font = "700 28px sans-serif";
    lines[i].forEach((line, j) => ctx.fillText(line, c.x + 10, y + 40 + j * 36));
    ctx.font = header ? "700 28px sans-serif" : "28px sans-serif";
  });
  return y + h;
}

// Notes under the table
function drawNotes(ctx, notes, y) {
  if (notes.length === 0) return y;
  y += 50;
  ctx.fillStyle = "#000000";
  ctx.font = "700 32px sans-serif";
  ctx.fillText("Notes", PAD, y);
  y += 44;
  ctx.font = "28px sans-serif";
  ctx.fillStyle = "#374151";
  for (const note of notes) {
    for (const line of wrap(ctx, note, W - PAD * 2)) {
      ctx.fillText(line, PAD, y);
      y += 38;
    }
  }
  return y;
}

// Draw on a tall canvas, then cut it to the height that was used
async function makeImage(fileName, draw) {
  const big = document.createElement("canvas");
  big.width = W;
  big.height = 8000;
  const ctx = big.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, W, big.height);
  const used = (await draw(ctx)) + 60;

  // Thin orange bar at the bottom
  ctx.fillStyle = "#f97316";
  ctx.fillRect(0, used, W, 20);

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = used + 20;
  canvas.getContext("2d").drawImage(big, 0, 0);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  return new File([blob], fileName, { type: "image/png" });
}

// File name like "Beginner-Plan-workout.png"
function fileName(title, kind) {
  return title.replace(/[^a-zA-Z0-9]+/g, "-") + "-" + kind + ".png";
}

export function workoutImage(plan, member) {
  return makeImage(fileName(plan.title, "workout"), async (ctx) => {
    let y = await drawTop(ctx, "Workout Plan", plan, member);
    const x = PAD;
    const cols = [60, 440, 120, 150, 190]; // #, Exercise, Sets, Reps, Weight
    const starts = cols.map((_, i) => x + cols.slice(0, i).reduce((a, b) => a + b, 0));

    for (const g of groupByDay(plan.exercises)) {
      y += 55;
      ctx.fillStyle = "#ea580c";
      ctx.font = "800 34px sans-serif";
      ctx.fillText(g.day, PAD, y);
      y += 16;
      const row = (texts) => texts.map((text, i) => ({ text, x: starts[i], width: cols[i] }));
      y = drawRow(ctx, row(["#", "Exercise", "Sets", "Reps", "Weight"]), y, true);
      g.list.forEach((e, i) => {
        y = drawRow(ctx, row([i + 1, e.name, e.sets, e.reps, weightText(e.weight)]), y, false);
      });
    }
    return drawNotes(ctx, plan.details ? plan.details.split("\n").filter((l) => l.trim()) : [], y + 10);
  });
}

export function mealImage(plan, member) {
  return makeImage(fileName(plan.title, "meal-plan"), async (ctx) => {
    let y = await drawTop(ctx, "Meal Plan", plan, member);
    const lines = mealLines(plan.details);
    const meals = lines.filter((m) => m.title && !m.title.startsWith("Note"));
    const notes = lines.filter((m) => !m.title || m.title.startsWith("Note"));

    const cols = [60, 320, 580]; // #, Meal Time, Food
    const starts = [PAD, PAD + 60, PAD + 380];
    const row = (texts, extra = {}) =>
      texts.map((text, i) => ({ text, x: starts[i], width: cols[i], ...(i === 1 ? extra : {}) }));

    y += 10;
    y = drawRow(ctx, row(["#", "Meal Time", "Food"]), y, true);
    meals.forEach((m, i) => {
      y = drawRow(ctx, row([i + 1, m.title, m.food], { color: "#ea580c", bold: true }), y, false);
    });
    return drawNotes(ctx, notes.map((n) => n.food), y + 10);
  });
}
