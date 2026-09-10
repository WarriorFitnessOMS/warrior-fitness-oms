// Weight and BMI records of one member
import { useState } from "react";
import { api } from "../../api.js";
import useApi from "../../hooks/useApi.js";
import { date } from "../../utils/format.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Table from "../../components/Table.jsx";
import MemberSearch from "../../components/MemberSearch.jsx";
import ConfirmDelete from "../../components/ConfirmDelete.jsx";
import ProgressForm from "./ProgressForm.jsx";
import ProgressChart from "./ProgressChart.jsx";
import BmiCard from "./BmiCard.jsx";
import AttendanceChart from "./AttendanceChart.jsx";
import Button from "../../components/Button.jsx";
import { progressImage } from "../../utils/progressImage.js";
import { download, shareWhatsApp } from "../../utils/share.js";

export default function Progress() {
  const [memberId, setMemberId] = useState("");
  const [deleteId, setDeleteId] = useState(null); // id we ask "are you sure?" for
  const [records, reload] = useApi("/progress?memberId=" + (memberId || 0));
  const [visits] = useApi("/attendance/monthly?memberId=" + (memberId || 0));

  async function remove(id) {
    await api("/progress/" + id, "DELETE");
    reload();
  }

  // Make the progress report image of this member
  async function makeImage() {
    const member = await api("/members/" + memberId);
    return { member, file: await progressImage(member, records, visits || []) };
  }

  async function sendWhatsApp() {
    const { member, file } = await makeImage();
    const message = `Hi ${member.fullName.split(" ")[0]}, here is your progress report from Warrior Fitness. Keep it up!`;
    shareWhatsApp(file, member.phone, message);
  }

  return (
    <div>
      <PageTitle title="Progress" />

      {deleteId && (
        <ConfirmDelete
          text="This progress record will be deleted."
          onYes={() => { remove(deleteId); setDeleteId(null); }}
          onNo={() => setDeleteId(null)}
        />
      )}

      <div className="mb-6 w-96">
        <MemberSearch onChange={setMemberId} label="Search member" />
      </div>

      {memberId && records && (
        <>
          <Panel title="Add Record">
            <ProgressForm memberId={memberId} onSaved={reload} />
          </Panel>

          {/* Share the weight chart, attendance and BMI as one image */}
          {records.length > 0 && (
            <div className="mb-4 flex justify-end gap-3">
              <Button color="grey" onClick={async () => download((await makeImage()).file)}>Download Image</Button>
              <button onClick={sendWhatsApp} className="rounded-lg bg-green-600 px-4 py-2 font-semibold text-white hover:bg-green-500">
                Send on WhatsApp
              </button>
            </div>
          )}

          {/* Weight chart, attendance chart and BMI card on one row */}
          <div className="mb-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
            <Panel title="Weight Chart" card inRow>
              <ProgressChart records={records} />
            </Panel>
            <Panel title="Attendance (last 3 months)" card inRow center>
              {visits && <AttendanceChart data={visits} />}
            </Panel>
            {records.length > 0 && <BmiCard record={records[records.length - 1]} />}
          </div>

          <Panel title="Records">
            <Table headers={["Date", "Weight (kg)", "Height (cm)", "BMI", "Note", ""]}>
              {records.map((r) => (
                <tr key={r.id}>
                  <td>{date(r.date)}</td>
                  <td>{r.weight}</td>
                  <td>{r.height}</td>
                  <td>{r.bmi}</td>
                  <td>{r.note || "-"}</td>
                  <td><button onClick={() => setDeleteId(r.id)} className="text-red-400 hover:underline">Delete</button></td>
                </tr>
              ))}
            </Table>
          </Panel>
        </>
      )}
    </div>
  );
}
