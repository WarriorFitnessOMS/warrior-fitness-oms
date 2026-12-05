// Add, edit, delete and list membership plans
import prisma from "../db.js";

// GET /api/plans
export async function getPlans(req, res) {
  const plans = await prisma.plan.findMany({
    orderBy: { price: "asc" },
    include: { _count: { select: { members: true } } },
  });
  res.json(plans);
}

// POST /api/plans
export async function createPlan(req, res) {
  const plan = await prisma.plan.create({ data: readPlan(req.body) });
  res.status(201).json(plan);
}

// PUT /api/plans/:id
export async function updatePlan(req, res) {
  const plan = await prisma.plan.update({
    where: { id: Number(req.params.id) },
    data: readPlan(req.body),
  });
  res.json(plan);
}

// DELETE /api/plans/:id
export async function deletePlan(req, res) {
  const id = Number(req.params.id);
  const used = await prisma.payment.count({ where: { planId: id } });

  // Do not delete a plan that already has payments
  if (used > 0) {
    return res.status(400).json({ message: "This plan has payments, so it cannot be deleted" });
  }

  await prisma.member.updateMany({ where: { planId: id }, data: { planId: null } });
  await prisma.plan.delete({ where: { id } });
  res.json({ message: "Plan deleted" });
}

// Take only the fields we need from the form
function readPlan(body) {
  return {
    name: body.name,
    price: Number(body.price),
    durationDays: Number(body.durationDays),
    description: body.description || null,
  };
}
