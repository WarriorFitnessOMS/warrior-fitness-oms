// Leaderboard second page: add and delete gym records and event winners
import { useState } from "react";
import { api } from "../../api.js";
import useApi from "../../hooks/useApi.js";
import { date } from "../../utils/format.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Table from "../../components/Table.jsx";
import SubMenu from "../../components/SubMenu.jsx";
import ConfirmDelete from "../../components/ConfirmDelete.jsx";
import leaderboardLinks from "./leaderboardLinks.js";
import RecordForm from "./RecordForm.jsx";
import EventForm from "./EventForm.jsx";

export default function LeaderboardAdd() {
  const [records, reloadRecords] = useApi("/leaderboard/records");
  const [events, reloadEvents] = useApi("/leaderboard/events");
  const [deleting, setDeleting] = useState(null); // { url, text } of the item we ask "are you sure?" for

  async function remove() {
    await api(deleting.url, "DELETE");
    setDeleting(null);
    reloadRecords();
    reloadEvents();
  }

  return (
    <div>
      <PageTitle title="Leaderboard" />
      <SubMenu links={leaderboardLinks} />

      {deleting && <ConfirmDelete text={deleting.text} onYes={remove} onNo={() => setDeleting(null)} />}

      <Panel title="Add Challenge Record">
        <p className="mb-4 text-sm text-gray-400">Add a record only after the member does it in front of the gym admin.</p>
        <RecordForm onSaved={reloadRecords} />
      </Panel>

      <Panel title="Add Event Winner">
        <p className="mb-4 text-sm text-gray-400">For members who won a bodybuilding or physique event.</p>
        <EventForm onSaved={reloadEvents} />
      </Panel>

      <Panel title="Challenge Records">
        <Table headers={["Challenge", "Member", "Result", "Date", "Note", ""]}>
          {records?.map((r) => (
            <tr key={r.id}>
              <td>{r.exercise}</td>
              <td>{r.member.fullName}</td>
              <td>{r.value} {r.unit}</td>
              <td>{date(r.date)}</td>
              <td>{r.note || "-"}</td>
              <td>
                <button onClick={() => setDeleting({ url: "/leaderboard/records/" + r.id, text: "This gym record will be deleted." })} className="text-red-400 hover:underline">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </Table>
      </Panel>

      <Panel title="Event Winners">
        <Table headers={["Event", "Place", "Member", "Date", "Photos", ""]}>
          {events?.map((e) => (
            <tr key={e.id}>
              <td>{e.title}</td>
              <td>{e.place}</td>
              <td>{e.member.fullName}</td>
              <td>{date(e.eventDate)}</td>
              <td>{e.photos.length}</td>
              <td>
                <button onClick={() => setDeleting({ url: "/leaderboard/events/" + e.id, text: "This event winner will be deleted." })} className="text-red-400 hover:underline">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </Table>
      </Panel>
    </div>
  );
}
