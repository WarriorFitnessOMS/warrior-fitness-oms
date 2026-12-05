// Mark a member as arrived and see today's list
import { useState } from "react";
import { api } from "../../api.js";
import useApi from "../../hooks/useApi.js";
import { time, inputDateTime } from "../../utils/format.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Table from "../../components/Table.jsx";
import Button from "../../components/Button.jsx";
import Input from "../../components/Input.jsx";
import Message from "../../components/Message.jsx";
import MemberSearch from "../../components/MemberSearch.jsx";
import ConfirmDelete from "../../components/ConfirmDelete.jsx";
import SubMenu from "../../components/SubMenu.jsx";
import attendanceLinks from "./attendanceLinks.js";

export default function CheckIn() {
  const [memberId, setMemberId] = useState("");
  const [checkIn, setCheckIn] = useState(inputDateTime());
  const [box, setBox] = useState(0); // changing this clears the search box
  const [error, setError] = useState("");
  const [deleteId, setDeleteId] = useState(null); // id we ask "are you sure?" for
  const [records, reload] = useApi("/attendance");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await api("/attendance", "POST", { memberId, checkIn: new Date(checkIn) });
      setMemberId("");
      setCheckIn(inputDateTime());
      setBox(box + 1);
      reload();
    } catch (err) {
      setError(err.message);
    }
  }

  // Undo a wrong check-in
  async function remove(id) {
    await api("/attendance/" + id, "DELETE");
    reload();
  }

  return (
    <div>
      <PageTitle title="Attendance" />
      <SubMenu links={attendanceLinks} />

      {deleteId && (
        <ConfirmDelete
          text="This check-in will be removed."
          onYes={() => { remove(deleteId); setDeleteId(null); }}
          onNo={() => setDeleteId(null)}
        />
      )}

      <Panel title="Check-in">
        <Message error={error} />
        <form onSubmit={handleSubmit} className="flex items-end gap-4">
          <div className="flex-1">
            <MemberSearch key={box} onChange={setMemberId} />
          </div>
          <div className="w-60">
            <Input label="Date and Time" type="datetime-local" value={checkIn} onChange={(e) => setCheckIn(e.target.value)} required />
          </div>
          <Button>Check In</Button>
        </form>
      </Panel>

      <Panel title={"Today (" + (records?.length || 0) + ")"}>
        <Table headers={["Member", "Time", ""]}>
          {records?.map((r) => (
            <tr key={r.id}>
              <td>{r.member.fullName}</td>
              <td>{time(r.checkIn)}</td>
              <td><button onClick={() => setDeleteId(r.id)} className="text-red-400 hover:underline">Undo</button></td>
            </tr>
          ))}
        </Table>
      </Panel>
    </div>
  );
}
