// Workout plans (each plan has exercise rows).
// Common plans are shared by many members, custom plans are for one member.
import prisma from "../db.js";

// Show exercises in the same order they were added, and who follows the plan
const withExercises = {
  members: { select: { id: true, fullName: true, phone: true }, orderBy: { fullName: "asc" } },
  exercises: { orderBy: { id: "asc" } },
};

// GET /api/workouts (common plans first)
export async function getWorkouts(req, res) {
  const workouts = await prisma.workout.findMany({
    include: withExercises,
    orderBy: [{ common: "desc" }, { title: "asc" }],
  });
  res.json(workouts);
}

// GET /api/workouts/5
export async function getWorkout(req, res) {
  const workout = await prisma.workout.findUnique({
    where: { id: Number(req.params.id) },
    include: withExercises,
  });
  res.json(workout);
}

// POST /api/workouts
export async function createWorkout(req, res) {
  const workout = await prisma.workout.create({
    data: { ...readWorkout(req.body), exercises: { create: readExercises(req.body) } },
  });
  await giveToMember(req.body, workout.id);
  res.status(201).json(workout);
}

// PUT /api/workouts/:id (old exercise rows are replaced with the new ones)
export async function updateWorkout(req, res) {
  const id = Number(req.params.id);
  await prisma.exercise.deleteMany({ where: { workoutId: id } });
  const workout = await prisma.workout.update({
    where: { id },
    data: { ...readWorkout(req.body), exercises: { create: readExercises(req.body) } },
  });
  await giveToMember(req.body, id);
  res.json(workout);
}

// DELETE /api/workouts/:id
export async function deleteWorkout(req, res) {
  await prisma.workout.delete({ where: { id: Number(req.params.id) } });
  res.json({ message: "Workout deleted" });
}

// POST /api/workouts/assign  { memberId, workoutId } (empty workoutId removes the plan)
export async function assignWorkout(req, res) {
  await prisma.member.update({
    where: { id: Number(req.body.memberId) },
    data: { workoutId: req.body.workoutId ? Number(req.body.workoutId) : null },
  });
  res.json({ message: "Workout plan assigned" });
}

function readWorkout(body) {
  return { title: body.title, details: body.details || null, common: Boolean(body.common) };
}

// A custom plan is given to the member it was made for
async function giveToMember(body, workoutId) {
  if (!body.common && body.memberId) {
    await prisma.member.update({ where: { id: Number(body.memberId) }, data: { workoutId } });
  }
}

// Keep only rows that have an exercise name
function readExercises(body) {
  return (body.exercises || [])
    .filter((e) => e.name)
    .map((e) => ({
      day: e.day,
      name: e.name,
      sets: Number(e.sets) || 1,
      reps: String(e.reps),
      weight: e.weight ? Number(e.weight) : null,
    }));
}
