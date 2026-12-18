// Add, edit, search, deactivate and view members
import prisma from "../db.js";
import { addDays, startOfDay, startOfToday } from "../utils/dates.js";

// GET /api/members?search=kamal
export async function getMembers(req, res) {
  const search = req.query.search || "";
  const members = await prisma.member.findMany({
    where: {
      OR: [
        { fullName: { contains: search, mode: "insensitive" } },
        { phone: { contains: search } },
      ],
    },
    include: { plan: true },
    orderBy: { id: "desc" },
  });
  res.json(members);
}

// GET /api/members/:id (one member with all details)
export async function getMember(req, res) {
  const member = await prisma.member.findUnique({
    where: { id: Number(req.params.id) },
    include: {
      plan: true,
      payments: { include: { plan: true }, orderBy: { paidAt: "desc" } },
      attendance: { orderBy: { checkIn: "desc" }, take: 10 },
      progress: { orderBy: { date: "desc" } },
    },
  });

  if (!member) return res.status(404).json({ message: "Member not found" });
  res.json(member);
}

// POST /api/members
export async function createMember(req, res) {
  const member = await prisma.member.create({ data: readMember(req.body) });
  res.status(201).json(member);
}

// PUT /api/members/:id
export async function updateMember(req, res) {
  const member = await prisma.member.update({
    where: { id: Number(req.params.id) },
    data: readMember(req.body),
  });
  res.json(member);
}

// PATCH /api/members/:id/freeze (freeze or unfreeze the membership)
// When unfrozen, the frozen days are added to the expiry date
export async function toggleFreeze(req, res) {
  const id = Number(req.params.id);
  const member = await prisma.member.findUnique({ where: { id } });
  if (!member) return res.status(404).json({ message: "Member not found" });

  if (!member.frozenAt) {
    if (!member.active || !member.expiryDate || member.expiryDate < startOfToday()) {
      return res.status(400).json({ message: "Only an active membership can be frozen" });
    }
    const updated = await prisma.member.update({ where: { id }, data: { frozenAt: new Date() } });
    return res.json(updated);
  }

  const days = Math.round((startOfToday() - startOfDay(member.frozenAt)) / 86400000);
  const updated = await prisma.member.update({
    where: { id },
    data: { frozenAt: null, expiryDate: addDays(member.expiryDate, days) },
  });
  res.json(updated);
}

// PATCH /api/members/:id/active (turn a member on or off)
export async function toggleActive(req, res) {
  const id = Number(req.params.id);
  const member = await prisma.member.findUnique({ where: { id } });
  const updated = await prisma.member.update({
    where: { id },
    data: { active: !member.active },
  });
  res.json(updated);
}

// DELETE /api/members/:id (also deletes the member's payments, attendance and plans)
export async function deleteMember(req, res) {
  await prisma.member.delete({ where: { id: Number(req.params.id) } });
  res.json({ message: "Member deleted" });
}

// Take only the fields we need from the form
function readMember(body) {
  return {
    fullName: body.fullName,
    phone: body.phone,
    email: body.email || null,
    gender: body.gender,
    birthDate: body.birthDate ? new Date(body.birthDate) : null,
    address: body.address || null,
    joinDate: body.joinDate ? new Date(body.joinDate) : new Date(),
  };
}
