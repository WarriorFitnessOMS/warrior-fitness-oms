// Member check-in, today's list and history
import prisma from "../db.js";
import { addDays, startOfDay, startOfToday } from "../utils/dates.js";

// POST /api/attendance (check in a member)
export async function checkIn(req, res) {
  const memberId = Number(req.body.memberId);

  // A frozen member can not check in
  const member = await prisma.member.findUnique({ where: { id: memberId } });
  if (member?.frozenAt) {
    return res.status(400).json({ message: "This membership is frozen" });
  }

  // Date and time of the check-in (the admin can enter an earlier time)
  const checkIn = req.body.checkIn ? new Date(req.body.checkIn) : new Date();
  const day = startOfDay(checkIn);

  // Stop the same member checking in twice in one day
  const already = await prisma.attendance.findFirst({
    where: { memberId, checkIn: { gte: day, lt: addDays(day, 1) } },
  });
  if (already) {
    return res.status(400).json({ message: "Member already checked in on this day" });
  }

  const record = await prisma.attendance.create({ data: { memberId, checkIn } });
  res.status(201).json(record);
}

// GET /api/attendance?date=2026-12-03 (one day, default today)
export async function getByDate(req, res) {
  const day = req.query.date ? new Date(req.query.date) : startOfToday();
  day.setHours(0, 0, 0, 0);

  const records = await prisma.attendance.findMany({
    where: { checkIn: { gte: day, lt: addDays(day, 1) } },
    include: { member: true },
    orderBy: { checkIn: "desc" },
  });
  res.json(records);
}

// GET /api/attendance/monthly?memberId=3 (check-ins of the last 3 months)
export async function getMonthly(req, res) {
  const memberId = Number(req.query.memberId);

  // Check-in times of the last 100 days (a little more than 3 months).
  // The page groups them into days, so the dates match the admin's own time zone.
  const from = new Date();
  from.setDate(from.getDate() - 100);

  const rows = await prisma.attendance.findMany({
    where: { memberId, checkIn: { gte: from } },
    orderBy: { checkIn: "asc" },
  });
  res.json(rows.map((r) => r.checkIn));
}

// DELETE /api/attendance/:id (undo a wrong check-in)
export async function deleteRecord(req, res) {
  await prisma.attendance.delete({ where: { id: Number(req.params.id) } });
  res.json({ message: "Check-in removed" });
}
