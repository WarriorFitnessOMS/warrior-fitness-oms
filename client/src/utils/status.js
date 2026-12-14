// Works out a member's status from their data
export function memberStatus(member) {
  if (!member.active) return "Inactive";
  if (member.frozenAt) return "Frozen";
  if (!member.expiryDate) return "Not Paid";
  if (new Date(member.expiryDate) < new Date()) return "Expired";
  return "Active";
}
