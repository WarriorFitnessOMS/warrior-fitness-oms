// Orange bar chart of income for the last 6 months
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { money } from "../../utils/format.js";

export default function IncomeChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={data}>
        <CartesianGrid stroke="#3d3d3d" vertical={false} />
        <XAxis dataKey="month" stroke="#aaa" />
        <YAxis stroke="#aaa" tickFormatter={(v) => v / 1000 + "K"} />
        <Tooltip cursor={{ fill: "#ffffff10" }} formatter={(v) => money(v)} contentStyle={{ background: "#0b0b0b", border: "none" }} />
        <Bar dataKey="income" name="Income" fill="#ff5a1f" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
