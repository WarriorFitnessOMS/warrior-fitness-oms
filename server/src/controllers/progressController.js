// Weight and BMI records for members
import prisma from "../db.js";

// GET /api/progress?memberId=3 (oldest first, good for the chart)
export async function getProgress(req, res) {
  const records = await prisma.progress.findMany({
    where: { memberId: Number(req.query.memberId) },
    orderBy: { date: "asc" },
  });
  res.json(records);
}

// POST /api/progress
export async function addProgress(req, res) {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  // BMI = weight (kg) / height (m) squared
  const meters = height / 100;
  const bmi = Number((weight / (meters * meters)).toFixed(1));

  const record = await prisma.progress.create({
    data: {
      weight,
      height,
      bmi,
      note: req.body.note || null,
      date: req.body.date ? new Date(req.body.date) : new Date(),
      memberId: Number(req.body.memberId),
    },
  });
  res.status(201).json(record);
}

// DELETE /api/progress/:id
export async function deleteProgress(req, res) {
  await prisma.progress.delete({ where: { id: Number(req.params.id) } });
  res.json({ message: "Record deleted" });
}
