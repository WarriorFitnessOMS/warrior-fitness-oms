// Meal plans.
// Common plans are shared by many members, custom plans are for one member.
import prisma from "../db.js";

// Who follows the plan
const withMembers = {
  members: { select: { id: true, fullName: true, phone: true }, orderBy: { fullName: "asc" } },
};

// GET /api/meals (common plans first)
export async function getMeals(req, res) {
  const meals = await prisma.meal.findMany({
    include: withMembers,
    orderBy: [{ common: "desc" }, { title: "asc" }],
  });
  res.json(meals);
}

// GET /api/meals/5
export async function getMeal(req, res) {
  const meal = await prisma.meal.findUnique({
    where: { id: Number(req.params.id) },
    include: withMembers,
  });
  res.json(meal);
}

// POST /api/meals
export async function createMeal(req, res) {
  const meal = await prisma.meal.create({ data: readMeal(req.body) });
  await giveToMember(req.body, meal.id);
  res.status(201).json(meal);
}

// PUT /api/meals/:id
export async function updateMeal(req, res) {
  const meal = await prisma.meal.update({
    where: { id: Number(req.params.id) },
    data: readMeal(req.body),
  });
  await giveToMember(req.body, meal.id);
  res.json(meal);
}

// DELETE /api/meals/:id
export async function deleteMeal(req, res) {
  await prisma.meal.delete({ where: { id: Number(req.params.id) } });
  res.json({ message: "Meal plan deleted" });
}

// POST /api/meals/assign  { memberId, mealId } (empty mealId removes the plan)
export async function assignMeal(req, res) {
  await prisma.member.update({
    where: { id: Number(req.body.memberId) },
    data: { mealId: req.body.mealId ? Number(req.body.mealId) : null },
  });
  res.json({ message: "Meal plan assigned" });
}

function readMeal(body) {
  return { title: body.title, details: body.details, common: Boolean(body.common) };
}

// A custom plan is given to the member it was made for
async function giveToMember(body, mealId) {
  if (!body.common && body.memberId) {
    await prisma.member.update({ where: { id: Number(body.memberId) }, data: { mealId } });
  }
}
