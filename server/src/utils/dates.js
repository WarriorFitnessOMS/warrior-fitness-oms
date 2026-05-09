// Small helpers for working with dates

// Add some days to a date
export function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

// Today at 00:00
export function startOfToday() {
  return startOfDay(new Date());
}

// Any date at 00:00
export function startOfDay(date) {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
}

// First day of this month at 00:00
export function startOfMonth() {
  const d = startOfToday();
  d.setDate(1);
  return d;
}
