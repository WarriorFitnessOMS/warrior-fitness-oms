// Makes a WhatsApp link with a ready payment reminder message
import { date } from "./format.js";
import { memberStatus } from "./status.js";

// 0712345678 -> 94712345678 (Sri Lanka code)
export function waNumber(phone) {
  const digits = (phone || "").replace(/\D/g, "");
  if (digits.startsWith("0")) return "94" + digits.slice(1);
  return digits;
}

export function reminderLink(member) {
  const name = member.fullName.split(" ")[0];
  const plan = member.plan?.name || "membership";
  const status = memberStatus(member);
  let text;
  if (status === "Not Paid") {
    text = `Hi ${name}, this is Warrior Fitness. Your membership payment is still pending. Please visit the gym to make the payment. Thank you!`;
  } else if (status === "Expired") {
    text = `Hi ${name}, this is Warrior Fitness. Your ${plan} plan expired on ${date(member.expiryDate)}. Please renew it to continue your training. Thank you!`;
  } else {
    text = `Hi ${name}, this is Warrior Fitness. Your ${plan} plan ends on ${date(member.expiryDate)}. Please renew it before that date to keep training without a break. Thank you!`;
  }
  return "https://wa.me/" + waNumber(member.phone) + "?text=" + encodeURIComponent(text);
}
