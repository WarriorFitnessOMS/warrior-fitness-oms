// List of membership plans
import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../../api.js";
import useApi from "../../hooks/useApi.js";
import { money } from "../../utils/format.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Button from "../../components/Button.jsx";
import Message from "../../components/Message.jsx";
import ConfirmDelete from "../../components/ConfirmDelete.jsx";

export default function PlanList() {
  const [plans, reload] = useApi("/plans");
  const [error, setError] = useState("");
  const [deleteId, setDeleteId] = useState(null); // id we ask "are you sure?" for

  async function remove(id) {
    try {
      await api("/plans/" + id, "DELETE");
      reload();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <PageTitle title="Plans">
        <Link to="/plans/new"><Button>+ Add Plan</Button></Link>
      </PageTitle>

      {deleteId && (
        <ConfirmDelete
          text="This plan will be deleted."
          onYes={() => { remove(deleteId); setDeleteId(null); }}
          onNo={() => setDeleteId(null)}
        />
      )}

      <Panel>
        <Message error={error} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {plans?.map((p) => (
            <div key={p.id} className="card flex flex-col rounded-2xl border border-line bg-side p-5">
              <h3 className="text-xl font-bold italic">{p.name}</h3>
              <p className="mt-2 text-3xl font-extrabold text-brand">{money(p.price)}</p>
              <p className="text-sm text-gray-400">for {p.durationDays} days</p>
              {p.description && <p className="mt-3 text-gray-300">{p.description}</p>}
              <p className="mt-3 text-sm font-semibold">{p._count.members} members on this plan</p>
              <div className="mt-auto space-x-4 pt-4">
                <Link to={"/plans/" + p.id + "/edit"} className="text-brand hover:underline">Edit</Link>
                <button onClick={() => setDeleteId(p.id)} className="text-red-400 hover:underline">Delete</button>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </div>
  );
}
