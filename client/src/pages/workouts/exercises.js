// Helpers for the exercise rows in a workout plan

export const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// A new empty row for the form
export function emptyExercise(day = "Monday") {
  return { day, name: "", sets: 3, reps: "10", weight: "" };
}

// Put the exercises into groups by day, Monday first
export function groupByDay(exercises) {
  return DAYS.map((day) => ({ day, list: exercises.filter((e) => e.day === day) })).filter((g) => g.list.length > 0);
}

// "40 kg" or "Body weight"
export function weightText(weight) {
  return weight ? weight + " kg" : "Body weight";
}
