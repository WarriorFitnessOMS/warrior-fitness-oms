// Attendance calendar for the last 3 months (13 weeks).
// Each square is one day: orange = came to the gym, grey = did not come.
// Rows are Monday to Sunday, so the admin can see which days the member usually comes.
const dayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function AttendanceChart({ data }) {
  // Days the member came (one check-in a day is enough)
  const cameDays = new Set(data.map((c) => new Date(c).toDateString()));

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Start on the Monday 12 weeks before this week
  const start = new Date(today);
  start.setDate(today.getDate() - ((today.getDay() + 6) % 7) - 12 * 7);

  // Build 13 weeks, each with 7 days
  const weeks = [];
  for (let w = 0; w < 13; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      const day = new Date(start);
      day.setDate(start.getDate() + w * 7 + d);
      const came = cameDays.has(day.toDateString());
      days.push({ day, came, future: day > today });
    }
    weeks.push(days);
  }

  // Month name above the week where a new month starts
  function monthLabel(week, w) {
    const first = week.find((d) => d.day.getDate() === 1);
    if (w === 0) return week[0].day.toLocaleString("en", { month: "short" });
    if (first) return first.day.toLocaleString("en", { month: "short" });
    return "";
  }

  return (
    <div>
      {/* Calendar */}
      <div className="flex gap-1 text-xs text-gray-400">
        <div className="mt-5 flex flex-col gap-1">
          {dayNames.map((n) => (
            <span key={n} className="h-4 leading-4">{n}</span>
          ))}
        </div>
        {weeks.map((week, w) => (
          <div key={w} className="flex flex-col gap-1">
            <span className="h-4 whitespace-nowrap leading-4">{monthLabel(week, w)}</span>
            {week.map((d, i) => (
              <div
                key={i}
                title={d.day.toDateString() + (d.came ? " - came" : "")}
                className={
                  "h-4 w-4 rounded " +
                  (d.future ? "bg-transparent" : d.came ? "bg-brand" : "bg-white/10")
                }
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
