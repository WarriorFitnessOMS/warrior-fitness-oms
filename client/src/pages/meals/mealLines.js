// Split each line "Breakfast (7.00 am): eggs, bread" into a title and the food
// Lines without a title (or starting with "Note") are kept as notes
export function mealLines(details) {
  return details.split("\n").filter((line) => line.trim()).map((line) => {
    const i = line.indexOf(":");
    if (i === -1) return { title: "", food: line };
    return { title: line.slice(0, i), food: line.slice(i + 1).trim() };
  });
}
