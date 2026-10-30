// Winner badge of one challenge, like the Figma leaderboard cards.
// Shows only the 1st place member.
import { date } from "../../utils/format.js";
import Laurel from "./Laurel.jsx";
import { badgeName } from "./records.js";

export default function BadgeCard({ exercise, first }) {
  return (
    <div className="card flex flex-col items-center rounded-2xl border border-line bg-page/60 p-5 text-center">
      <h3 className="text-2xl font-extrabold italic text-brand">{badgeName(exercise)}</h3>
      <p className="font-semibold">
        {exercise}: {first.value} {first.unit}
      </p>

      <Laurel place={1} />

      <div className="flex items-center gap-3">
        {first.photo && <img src={first.photo} className="h-12 w-12 rounded-full border-2 border-brand object-cover" />}
        <span className="text-lg font-semibold">{first.member.fullName}</span>
      </div>
      <p className="mt-2 text-xs text-gray-400">Achieved on {date(first.date)}</p>
    </div>
  );
}
