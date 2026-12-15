// Printable workout plan to give to the member
import { useParams, useSearchParams } from "react-router-dom";
import useApi from "../../hooks/useApi.js";
import Logo from "../../components/Logo.jsx";
import Button from "../../components/Button.jsx";
import { groupByDay, weightText } from "./exercises.js";

export default function WorkoutPrint() {
  const { id } = useParams();
  const [search] = useSearchParams();
  const memberId = search.get("member"); // member searched on the plans page
  const [plan] = useApi("/workouts/" + id);

  if (!plan) return <p>Loading...</p>;

  // The member to print: the searched member, or the owner of a custom plan
  const member = plan.members.find((m) => String(m.id) === memberId) || (!plan.common && plan.members[0]);

  return (
    <div className="max-w-3xl rounded-3xl bg-white p-8 text-black">
      <Logo />
      <h2 className="mb-4 mt-4 text-2xl font-bold">Workout Plan</h2>

      {/* Show the member if we know him, if not leave a blank line to write the name */}
      {member ? (
        <>
          <p>Member: <b>{member.fullName}</b></p>
          <p>Phone: {member.phone}</p>
        </>
      ) : (
        <p>Member: ______________________________</p>
      )}
      <p className="mb-4">Plan type: {plan.common ? "Pre-configured plan" : "Custom plan"}</p>

      <h3 className="mb-2 text-xl font-bold">{plan.title}</h3>

      {/* One table for each training day */}
      {groupByDay(plan.exercises).map((g) => (
        <div key={g.day} className="mb-4 break-inside-avoid">
          <h4 className="mb-1 font-bold text-orange-600">{g.day}</h4>
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-gray-300 px-2 py-1">#</th>
                <th className="border border-gray-300 px-2 py-1">Exercise</th>
                <th className="border border-gray-300 px-2 py-1">Sets</th>
                <th className="border border-gray-300 px-2 py-1">Reps</th>
                <th className="border border-gray-300 px-2 py-1">Weight</th>
              </tr>
            </thead>
            <tbody>
              {g.list.map((e, i) => (
                <tr key={e.id}>
                  <td className="border border-gray-300 px-2 py-1">{i + 1}</td>
                  <td className="border border-gray-300 px-2 py-1">{e.name}</td>
                  <td className="border border-gray-300 px-2 py-1">{e.sets}</td>
                  <td className="border border-gray-300 px-2 py-1">{e.reps}</td>
                  <td className="border border-gray-300 px-2 py-1">{weightText(e.weight)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}

      {plan.details && (
        <>
          <h4 className="font-bold">Notes</h4>
          <p className="whitespace-pre-line">{plan.details}</p>
        </>
      )}

      <div className="no-print mt-6 flex gap-3">
        <Button className="text-white" onClick={() => window.print()}>Print</Button>
      </div>
    </div>
  );
}
