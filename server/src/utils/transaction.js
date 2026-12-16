// Makes a random transaction number like "TXN-7F3A9C2E"
import crypto from "crypto";

export function newTransactionNo() {
  return "TXN-" + crypto.randomBytes(4).toString("hex").toUpperCase();
}
