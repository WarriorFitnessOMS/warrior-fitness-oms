// Numbers and chart data for the dashboard
import prisma from "../db.js";
import { addDays, startOfToday, startOfMonth } from "../utils/dates.js";

// GET /api/dashboard
export async function getDashboard(req, res) {
  const today = startOfToday();

  const activeMembers = await prisma.member.count({
    where: { active: true, frozenAt: null, expiryDate: { gte: today } },
  });
  const todayCheckIns = await prisma.attendance.count({ where: { checkIn: { gte: today } } });
  const dueSoon = await prisma.member.count({
    where: {
      active: true,
      frozenAt: null,
      OR: [{ expiryDate: null }, { expiryDate: { lte: addDays(today, 7) } }],
    },
  });
  const income = await prisma.payment.aggregate({
    _sum: { amount: true },
    where: { paidAt: { gte: startOfMonth() } },
  });
  // Members whose next payment is due in the next 7 days
  const upcomingDue = await prisma.member.findMany({
    where: { active: true, frozenAt: null, expiryDate: { gte: today, lte: addDays(today, 7) } },
    include: { plan: true },
    orderBy: { expiryDate: "asc" },
  });
  // Members with a valid membership who have not come for more than 7 days
  const members = await prisma.member.findMany({
    where: { active: true, frozenAt: null, expiryDate: { gte: today } },
    include: { attendance: { orderBy: { checkIn: "desc" }, take: 1 } },
  });
  const notComing = [];
  for (const m of members) {
    const lastVisit = m.attendance[0] ? m.attendance[0].checkIn : null;
    if (!lastVisit || lastVisit < addDays(today, -7)) {
      const daysAway = lastVisit ? Math.floor((today - lastVisit) / 86400000) + 1 : null;
      notComing.push({ id: m.id, fullName: m.fullName, phone: m.phone, lastVisit, daysAway });
    }
  }
  // Longest away first
  notComing.sort((a, b) => (b.daysAway ?? 9999) - (a.daysAway ?? 9999));

  res.json({
    activeMembers,
    todayCheckIns,
    dueSoon,
    monthIncome: income._sum.amount || 0,
    upcomingDue,
    notComing,
    chart: await lastSixMonths(),
  });
}

// Income for the last 6 months, for the bar chart
async function lastSixMonths() {
  const chart = [];
  for (let i = 5; i >= 0; i--) {
    const from = new Date();
    from.setDate(1);
    from.setHours(0, 0, 0, 0);
    from.setMonth(from.getMonth() - i);
    const to = new Date(from);
    to.setMonth(to.getMonth() + 1);

    const sum = await prisma.payment.aggregate({
      _sum: { amount: true },
      where: { paidAt: { gte: from, lt: to } },
    });
    chart.push({
      month: from.toLocaleString("en", { month: "short" }),
      income: sum._sum.amount || 0,
    });
  }
  return chart;
}
