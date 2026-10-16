// Printable meal plan page
import { useParams, useSearchParams } from "react-router-dom";
import useApi from "../../hooks/useApi.js";
import Logo from "../../components/Logo.jsx";
import Button from "../../components/Button.jsx";
import { mealImage } from "../../utils/planImage.js";
import { download, shareWhatsApp } from "../../utils/share.js";
import { mealLines } from "./mealLines.js";

export default function MealPrint() {
  const { id } = useParams();
  const [search] = useSearchParams();
  const memberId = search.get("member"); // member searched on the plans page
  const [plan] = useApi("/meals/" + id);

  if (!plan) return <p>Loading...</p>;

  // The member to print: the searched member, or the owner of a custom plan
  const member = plan.members.find((m) => String(m.id) === memberId) || (!plan.common && plan.members[0]);

  // Meal times go in the table, lines without a meal time go under Notes
  const lines = mealLines(plan.details);
  const meals = lines.filter((m) => m.title && !m.title.startsWith("Note"));
  const notes = lines.filter((m) => !m.title || m.title.startsWith("Note"));

  // Message sent with the image
  const message = member && `Hi ${member.fullName.split(" ")[0]}, here is your meal plan from Warrior Fitness. Stick to it and see you at the gym!`;

  async function sendWhatsApp() {
    shareWhatsApp(await mealImage(plan, member), member.phone, message);
  }

  return (
    <div className="max-w-3xl rounded-3xl bg-white p-8 text-black">
      <Logo />
      <h2 className="mb-4 mt-4 text-2xl font-bold">Meal Plan</h2>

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

      <table className="mb-4 w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="border border-gray-300 px-2 py-1">#</th>
            <th className="border border-gray-300 px-2 py-1">Meal Time</th>
            <th className="border border-gray-300 px-2 py-1">Food</th>
          </tr>
        </thead>
        <tbody>
          {meals.map((m, i) => (
            <tr key={i}>
              <td className="border border-gray-300 px-2 py-1">{i + 1}</td>
              <td className="border border-gray-300 px-2 py-1 font-bold text-orange-600">{m.title}</td>
              <td className="border border-gray-300 px-2 py-1">{m.food}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {notes.length > 0 && (
        <>
          <h4 className="font-bold">Notes</h4>
          {notes.map((m, i) => (
            <p key={i}>{m.food}</p>
          ))}
        </>
      )}

      <div className="no-print mt-6 flex gap-3">
        <Button className="text-white" onClick={() => window.print()}>Print</Button>
        <Button color="grey" onClick={async () => download(await mealImage(plan, member))}>Download Image</Button>
        {/* Only when we know the member, so there is a phone number to send to */}
        {member && (
          <button onClick={sendWhatsApp} className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-500">
            Send on WhatsApp
          </button>
        )}
      </div>
      {member && (
        <p className="no-print mt-2 text-sm text-gray-500">
          If the share menu does not open, the image is downloaded. Attach it in the WhatsApp chat that opens.
        </p>
      )}
    </div>
  );
}
