// Line chart of weight over time
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { date } from "../../utils/format.js";

// Green dot when weight went down, red dot when it went up
function Dot({ cx, cy, index, payload, data }) {
  const before = data[index - 1];
  let color = "#ff5a1f";
  if (before && payload.weight < before.weight) color = "#22c55e";
  if (before && payload.weight > before.weight) color = "#ef4444";
  return <circle key={index} cx={cx} cy={cy} r={6} fill={color} stroke="#0b0b0b" strokeWidth={2} />;
}

export default function ProgressChart({ records }) {
  // Make the date short for the bottom axis
  const data = records.map((r) => ({ ...r, day: date(r.date) }));

  return (
    <div>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={data}>
          <CartesianGrid stroke="#3d3d3d" vertical={false} />
          <XAxis dataKey="day" stroke="#aaa" />
          {/* Start the axis close to the lowest weight so small changes look big */}
          <YAxis stroke="#aaa" domain={["dataMin - 1", "dataMax + 1"]} allowDecimals={false} unit=" kg" width={70} />
          <Tooltip contentStyle={{ background: "#0b0b0b", border: "none" }} />
          <Line type="linear" dataKey="weight" name="Weight (kg)" stroke="#ff5a1f" strokeWidth={3} dot={<Dot data={data} />} />
        </LineChart>
      </ResponsiveContainer>
      <p className="mt-2 text-sm text-gray-400">
        <span className="text-green-500">Green</span> = weight went down, <span className="text-red-500">red</span> = weight went up
      </p>
    </div>
  );
}
