// Member code used on the ID card and in the QR code, e.g. id 7 -> "WF007"
export function memberCode(id) {
  return "WF" + String(id).padStart(3, "0");
}

// "WF007" -> 7 (returns null if the text is not a member code)
export function idFromCode(text) {
  const match = /^WF(\d+)$/i.exec((text || "").trim());
  return match ? Number(match[1]) : null;
}
