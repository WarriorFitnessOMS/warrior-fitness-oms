// Record types the gym admin can add, with the unit of each one
export const EXERCISES = [
  { name: "Deadlift", unit: "kg" },
  { name: "Bench Press", unit: "kg" },
  { name: "Squat", unit: "kg" },
  { name: "Push-ups", unit: "reps" },
  { name: "Pull-ups", unit: "reps" },
  { name: "Plank", unit: "seconds" },
];

// Gold, silver and bronze text colours for 1st, 2nd and 3rd
export const MEDALS = ["text-yellow-400", "text-gray-300", "text-amber-600"];

// Badge names for the normal challenges
const BADGE_NAMES = {
  Deadlift: "Deadlift Dominator",
  "Bench Press": "Bench Press King",
  Squat: "Squat Monarch",
  "Push-ups": "Push-Up Power",
  "Pull-ups": "Pull-Up Champion",
  Plank: "Plank Prodigy",
};

export function badgeName(exercise) {
  return BADGE_NAMES[exercise] || exercise + " Champion";
}

// All challenges that have records. Normal ones first, then custom ones.
export function challengeList(records) {
  const names = EXERCISES.map((e) => e.name);
  for (const r of records) {
    if (!names.includes(r.exercise)) names.push(r.exercise);
  }
  return names.filter((name) => records.some((r) => r.exercise === name));
}

// Best record of one exercise (the winner)
export function winnerFor(records, exercise) {
  // records come best first
  return records.find((r) => r.exercise === exercise);
}
