// History of every challenge: all the members who held the 1st place,
// from the current winner back to the first one
import { useState } from "react";
import { api } from "../../api.js";
import useApi from "../../hooks/useApi.js";
import { date } from "../../utils/format.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Table from "../../components/Table.jsx";
import SubMenu from "../../components/SubMenu.jsx";
import ConfirmDelete from "../../components/ConfirmDelete.jsx";
import EditRecord from "./EditRecord.jsx";
import leaderboardLinks from "./leaderboardLinks.js";
import { badgeName, challengeList } from "./records.js";

// Winners of one challenge. A record is a winner if it beat
// every record before it. Newest winner comes first.
function winnersOf(records, name) {
  const list = records
    .filter((r) => r.exercise === name)
    .sort((a, b) => new Date(a.date) - new Date(b.date));
  const winners = [];
  for (const r of list) {
    const best = winners[winners.length - 1];
    if (!best || r.value > best.value) winners.push(r);
  }
  // the next winner's date is the day this one lost the 1st place
  return winners.map((w, i) => ({ ...w, until: winners[i + 1]?.date })).reverse();
}

export default function LeaderboardHistory() {
  const [records, reload] = useApi("/leaderboard/records");
  const [editing, setEditing] = useState(null); // record in the edit box
  const [deleting, setDeleting] = useState(null); // record we ask "are you sure?" for

  async function remove() {
    await api("/leaderboard/records/" + deleting.id, "DELETE");
    setDeleting(null);
    reload();
  }

  return (
    <div>
      <PageTitle title="Leaderboard" />
      <SubMenu links={leaderboardLinks} />

      {editing && (
        <EditRecord
          record={editing}
          onClose={() => setEditing(null)}
          onSaved={() => {
            setEditing(null);
            reload();
          }}
        />
      )}
      {deleting && <ConfirmDelete text="This record will be deleted from the history." onYes={remove} onNo={() => setDeleting(null)} />}

      {records?.length === 0 && (
        <Panel title="History">
          <p className="text-gray-400">No challenge records yet.</p>
        </Panel>
      )}

      {records &&
        challengeList(records).map((name) => (
          <Panel key={name} title={badgeName(name) + " (" + name + ")"}>
            <Table headers={["", "Member", "Result", "Won On", "Held Until", "Note", "Status", ""]}>
              {winnersOf(records, name).map((w) => (
                <tr key={w.id}>
                  <td>
                    {w.photo ? (
                      <img src={w.photo} alt="" className="h-10 w-10 rounded-full object-cover" />
                    ) : (
                      "-"
                    )}
                  </td>
                  <td>{w.member.fullName}</td>
                  <td>{w.value} {w.unit}</td>
                  <td>{date(w.date)}</td>
                  <td>{w.until ? date(w.until) : "Now"}</td>
                  <td>{w.note || "-"}</td>
                  <td>
                    {w.until ? (
                      <span className="text-gray-400">Past Winner</span>
                    ) : (
                      <span className="font-semibold text-brand">Current Winner</span>
                    )}
                  </td>
                  <td className="space-x-3 whitespace-nowrap">
                    <button onClick={() => setEditing(w)} className="text-brand hover:underline">
                      Edit
                    </button>
                    <button onClick={() => setDeleting(w)} className="text-red-400 hover:underline">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </Table>
          </Panel>
        ))}
    </div>
  );
}
