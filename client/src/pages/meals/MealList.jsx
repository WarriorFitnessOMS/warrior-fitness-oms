// Meal plans page
// Shows the pre-configured plans. Search a member to see only his plan (pre-configured or custom)
import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api.js";
import useApi from "../../hooks/useApi.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Button from "../../components/Button.jsx";
import Select from "../../components/Select.jsx";
import ConfirmDelete from "../../components/ConfirmDelete.jsx";
import MemberSearch from "../../components/MemberSearch.jsx";
import { mealLines } from "./mealLines.js";

export default function MealList() {
  const [memberId, setMemberId] = useState("");
  const [deleteId, setDeleteId] = useState(null); // id we ask "are you sure?" for
  const [meals, reload] = useApi("/meals");
  const [members] = useApi("/members");

  const common = meals?.filter((w) => w.common) || [];

  // The member we searched for and the plan he follows
  const member = members?.find((m) => String(m.id) === memberId);
  const myPlan = meals?.find((w) => w.members.some((m) => String(m.id) === memberId));

  async function remove(id) {
    await api("/meals/" + id, "DELETE");
    reload();
  }

  // Give the searched member another plan
  async function assign(mealId) {
    await api("/meals/assign", "POST", { memberId, mealId });
    reload();
  }

  // One plan card
  function card(w) {
    return (
      <Panel key={w.id} title={w.title} card>
        <p className="mb-2 text-sm text-gray-400">
          {w.common
            ? "Used by " + w.members.length + " members"
            : "Custom plan for " + (w.members[0]?.fullName || "nobody")}
        </p>
        {mealLines(w.details).map((m, i) => (
          <div key={i} className="mb-2">
            <p className="font-semibold text-brand">{m.title}</p>
            <p className="text-sm">{m.food}</p>
          </div>
        ))}
        <div className="mt-4 space-x-3">
          <Link to={"/meals/" + w.id + "/edit"} className="text-brand hover:underline">Edit</Link>
          {/* Share only when a member is selected */}
          {member && (
            <Link to={"/meals/" + w.id + "/print?member=" + member.id} className="text-brand hover:underline">Share</Link>
          )}
          <button onClick={() => setDeleteId(w.id)} className="text-red-400 hover:underline">Delete</button>
        </div>
      </Panel>
    );
  }

  return (
    <div>
      <PageTitle title="Meal Plans">
        <Link to="/meals/new"><Button>+ Add Meal Plan</Button></Link>
      </PageTitle>

      {deleteId && (
        <ConfirmDelete
          text="This meal plan will be deleted. Members using it will have no plan."
          onYes={() => { remove(deleteId); setDeleteId(null); }}
          onNo={() => setDeleteId(null)}
        />
      )}

      {/* Search a member to see which plan he follows */}
      <div className="mb-6 w-96">
        <MemberSearch onChange={setMemberId} label="Search member" />
      </div>

      {member && (
        <Panel title={member.fullName + "'s Meal Plan"}>
          <p className="mb-4">
            {myPlan ? (
              <>
                <b>{myPlan.title}</b>{" "}
                <span className="text-gray-400">({myPlan.common ? "Pre-configured plan" : "Custom plan"})</span>
              </>
            ) : (
              <span className="text-gray-400">No plan given yet.</span>
            )}
          </p>
          <div className="w-96">
            <Select label="Change plan" value={myPlan?.id || ""} onChange={(e) => assign(e.target.value)}>
              <option value="">No plan</option>
              {common.map((w) => (
                <option key={w.id} value={w.id}>{w.title}</option>
              ))}
              {myPlan && !myPlan.common && <option value={myPlan.id}>{myPlan.title} (custom)</option>}
            </Select>
          </div>
        </Panel>
      )}

      {/* Searched a member: show only his plan. If not: show the pre-configured plans */}
      {member ? (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {myPlan && card(myPlan)}
        </div>
      ) : (
        <>
          <h2 className="mb-3 mt-6 text-xl font-bold">Pre-configured Plans</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {common.map(card)}
          </div>
        </>
      )}
    </div>
  );
}
