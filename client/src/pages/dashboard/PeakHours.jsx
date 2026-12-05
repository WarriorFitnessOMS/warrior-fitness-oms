// Heat map of check-ins by day and hour. Darker orange = more members came
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const HOURS = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22];

// 6 -> "6a", 12 -> "12p", 18 -> "6p"
function hourLabel(h) {
  if (h === 12) return "12p";
  return h < 12 ? h + "a" : h - 12 + "p";
}

export default function PeakHours({ grid }) {
  // The busiest cell gets the full colour, the others are lighter
  const max = Math.max(1, ...grid.flat());

  return (
    <div>
      <table className="w-full table-fixed border-separate border-spacing-1 text-xs">
        <thead>
          <tr>
            <th className="w-10"></th>
            {HOURS.map((h) => (
              <th key={h} className="font-normal text-gray-400">
                {h % 3 === 0 ? hourLabel(h) : ""}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {grid.map((row, d) => (
            <tr key={d}>
              <td className="pr-1 text-gray-400">{DAYS[d]}</td>
              {row.map((count, i) => (
                <td
                  key={i}
                  title={DAYS[d] + " " + hourLabel(HOURS[i]) + ": " + count + " check-ins"}
                  className="h-8 rounded"
                  style={{ backgroundColor: count ? `rgba(255, 90, 31, ${0.15 + (count / max) * 0.85})` : "#2a2a2a" }}
                ></td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-3 flex items-center justify-end gap-2 text-xs text-gray-400">
        Quiet
        <span className="h-3 w-3 rounded" style={{ backgroundColor: "rgba(255, 90, 31, 0.2)" }}></span>
        <span className="h-3 w-3 rounded" style={{ backgroundColor: "rgba(255, 90, 31, 0.6)" }}></span>
        <span className="h-3 w-3 rounded" style={{ backgroundColor: "rgba(255, 90, 31, 1)" }}></span>
        Busy
      </div>
    </div>
  );
}
