// Card that shows the latest BMI, what it means and where it sits on the BMI scale
function bmiStatus(bmi) {
  if (bmi < 18.5) return { text: "Underweight", color: "text-blue-400", tip: "Try to gain some healthy weight." };
  if (bmi < 25) return { text: "Normal", color: "text-green-400", tip: "Healthy range. Keep it up." };
  if (bmi < 30) return { text: "Overweight", color: "text-orange-400", tip: "A little above the healthy range." };
  return { text: "Obese", color: "text-red-400", tip: "Talk to a trainer about a weight loss plan." };
}

export default function BmiCard({ record }) {
  const status = bmiStatus(record.bmi);

  // Place the marker on a scale from BMI 15 to 40
  let left = ((record.bmi - 15) / 25) * 100;
  if (left < 0) left = 0;
  if (left > 100) left = 100;

  return (
    <div className="card flex flex-col rounded-3xl border border-line bg-panel p-6">
      <h2 className="mb-4 text-2xl font-bold italic">Current BMI</h2>

      <div className="flex items-end gap-3">
        <p className={"text-6xl font-extrabold " + status.color}>{record.bmi}</p>
        <p className={"mb-2 text-xl font-bold " + status.color}>{status.text}</p>
      </div>
      <p className="mt-1 text-sm text-gray-400">{status.tip}</p>

      {/* BMI scale with a marker for this member */}
      <div className="relative mt-8">
        <div className="flex h-3 overflow-hidden rounded-full">
          <div className="bg-blue-500" style={{ width: "14%" }} />
          <div className="bg-green-500" style={{ width: "26%" }} />
          <div className="bg-orange-500" style={{ width: "20%" }} />
          <div className="bg-red-500" style={{ width: "40%" }} />
        </div>
        <div className="absolute -top-1.5 h-6 w-1.5 -translate-x-1/2 rounded bg-white" style={{ left: left + "%" }} />
        <div className="relative mt-2 h-4 text-xs text-gray-400">
          <span className="absolute left-[14%] -translate-x-1/2">18.5</span>
          <span className="absolute left-[40%] -translate-x-1/2">25</span>
          <span className="absolute left-[60%] -translate-x-1/2">30</span>
        </div>
      </div>

      {/* Latest weight and height */}
      <div className="mt-auto grid grid-cols-2 gap-3 pt-6">
        <div className="rounded-2xl bg-black/30 p-3">
          <p className="text-xs uppercase text-gray-400">Weight</p>
          <p className="text-xl font-bold">{record.weight} kg</p>
        </div>
        <div className="rounded-2xl bg-black/30 p-3">
          <p className="text-xs uppercase text-gray-400">Height</p>
          <p className="text-xl font-bold">{record.height} cm</p>
        </div>
      </div>
    </div>
  );
}
