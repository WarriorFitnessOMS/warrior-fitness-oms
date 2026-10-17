// Monthly check-in leaderboard and gym records
import prisma from "../db.js";

// GET /api/leaderboard?period=all or ?period=last (top 10 members by check-ins)
// all = all time, last = last month (1st to the end of last month)
export async function getLeaderboard(req, res) {
  const now = new Date();
  let where = {};
  if (req.query.period === "last") {
    const from = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const to = new Date(now.getFullYear(), now.getMonth(), 1);
    where = { checkIn: { gte: from, lt: to } };
  }

  // Count the check-ins of each member
  const counts = await prisma.attendance.groupBy({
    by: ["memberId"],
    where,
    _count: { id: true },
    orderBy: { _count: { id: "desc" } },
    take: 10,
  });

  const members = await prisma.member.findMany({
    where: { id: { in: counts.map((c) => c.memberId) } },
  });

  res.json(
    counts.map((c) => ({
      member: members.find((m) => m.id === c.memberId),
      visits: c._count.id,
    }))
  );
}

// GET /api/leaderboard/records (all gym records, best first)
export async function getRecords(req, res) {
  const records = await prisma.gymRecord.findMany({
    include: { member: true },
    orderBy: [{ value: "desc" }, { date: "asc" }],
  });
  res.json(records);
}

// POST /api/leaderboard/records
export async function addRecord(req, res) {
  const record = await prisma.gymRecord.create({
    data: {
      exercise: req.body.exercise,
      value: Number(req.body.value),
      unit: req.body.unit,
      note: req.body.note || null,
      photo: req.body.photo || null,
      date: req.body.date ? new Date(req.body.date) : new Date(),
      memberId: Number(req.body.memberId),
    },
  });
  res.status(201).json(record);
}

// PUT /api/leaderboard/records/:id (edit result, date, note or photo)
export async function updateRecord(req, res) {
  const record = await prisma.gymRecord.update({
    where: { id: Number(req.params.id) },
    data: {
      value: Number(req.body.value),
      note: req.body.note || null,
      photo: req.body.photo || null,
      date: new Date(req.body.date),
    },
  });
  res.json(record);
}

// DELETE /api/leaderboard/records/:id
export async function deleteRecord(req, res) {
  await prisma.gymRecord.delete({ where: { id: Number(req.params.id) } });
  res.json({ message: "Record deleted" });
}

// GET /api/leaderboard/events
export async function getEvents(req, res) {
  const events = await prisma.eventWin.findMany({
    include: { member: true },
    orderBy: { eventDate: "desc" },
  });
  res.json(events);
}

// POST /api/leaderboard/events
export async function addEvent(req, res) {
  const event = await prisma.eventWin.create({
    data: {
      title: req.body.title,
      place: req.body.place,
      description: req.body.description || null,
      eventDate: new Date(req.body.eventDate),
      photos: req.body.photos || [],
      memberId: Number(req.body.memberId),
    },
  });
  res.status(201).json(event);
}

// DELETE /api/leaderboard/events/:id
export async function deleteEvent(req, res) {
  await prisma.eventWin.delete({ where: { id: Number(req.params.id) } });
  res.json({ message: "Event deleted" });
}
