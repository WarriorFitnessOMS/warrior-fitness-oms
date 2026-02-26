// Show money and dates in a nice way

// 4000 -> "Rs. 4,000"
export function money(amount) {
  return "Rs. " + Number(amount).toLocaleString("en-LK");
}

// Date -> "03 Dec 2026"
export function date(value) {
  if (!value) return "-";
  return new Date(value).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// Date -> "06:15 AM"
export function time(value) {
  return new Date(value).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

// Date -> "2026-12-03" (for date inputs)
export function inputDate(value) {
  return value ? inputDateTime(value).slice(0, 10) : "";
}

// Date -> "2026-12-03T18:30" for a date and time box (local time)
export function inputDateTime(value) {
  const d = value ? new Date(value) : new Date();
  const local = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}
