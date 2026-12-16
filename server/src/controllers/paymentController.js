// Record cash payments, receipts, due list and income report
import prisma from "../db.js";
import { addDays, startOfDay, startOfToday } from "../utils/dates.js";
import { newTransactionNo } from "../utils/transaction.js";

// GET /api/payments (latest first)
export async function getPayments(req, res) {
  const payments = await prisma.payment.findMany({
    include: { member: true, plan: true },
    orderBy: { paidAt: "desc" },
  });
  res.json(payments);
}

// GET /api/payments/:id (used for the receipt)
export async function getPayment(req, res) {
  const payment = await prisma.payment.findUnique({
    where: { id: Number(req.params.id) },
    include: { member: true, plan: true },
  });

  if (!payment) return res.status(404).json({ message: "Payment not found" });
  res.json(payment);
}

// POST /api/payments
export async function createPayment(req, res) {
  const memberId = Number(req.body.memberId);
  const planId = Number(req.body.planId);

  const member = await prisma.member.findUnique({ where: { id: memberId } });
  const plan = await prisma.plan.findUnique({ where: { id: planId } });

  // Paid date and time (the admin can change it if the payment was taken earlier)
  const paidAt = req.body.paidAt ? new Date(req.body.paidAt) : new Date();

  // New expiry: start from the paid day, or from the old expiry if it is still valid
  const paidDay = startOfDay(paidAt);
  const start = member.expiryDate > paidDay ? member.expiryDate : paidDay;
  const expiryDate = addDays(start, plan.durationDays);

  // Save the payment and update the member together
  const [payment] = await prisma.$transaction([
    prisma.payment.create({
      data: {
        transactionNo: newTransactionNo(),
        memberId,
        planId,
        amount: plan.price,
        paidAt,
        expiryDate,
        note: req.body.note || null,
      },
    }),
    prisma.member.update({ where: { id: memberId }, data: { planId, expiryDate } }),
  ]);

  res.status(201).json(payment);
}

// GET /api/payments/due (expired, not paid, or expiring in 7 days)
export async function getDueList(req, res) {
  const members = await prisma.member.findMany({
    where: {
      active: true,
      frozenAt: null,
      OR: [{ expiryDate: null }, { expiryDate: { lte: addDays(startOfToday(), 7) } }],
    },
    include: { plan: true },
    orderBy: { expiryDate: "asc" },
  });
  res.json(members);
}

// GET /api/payments/report?year=2026 (income for each month)
export async function getIncomeReport(req, res) {
  const year = Number(req.query.year) || new Date().getFullYear();
  const payments = await prisma.payment.findMany({
    where: { paidAt: { gte: new Date(year, 0, 1), lt: new Date(year + 1, 0, 1) } },
  });

  // 12 boxes, one for each month
  const months = Array(12).fill(0);
  payments.forEach((p) => (months[p.paidAt.getMonth()] += p.amount));

  res.json({ year, months, total: months.reduce((a, b) => a + b, 0) });
}
