// See who came on a chosen day
import { useState } from "react";
import useApi from "../../hooks/useApi.js";
import { inputDate, time } from "../../utils/format.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Table from "../../components/Table.jsx";
import Input from "../../components/Input.jsx";
import SubMenu from "../../components/SubMenu.jsx";
import attendanceLinks from "./attendanceLinks.js";

export default function AttendanceHistory() {
  const [day, setDay] = useState(inputDate(new Date()));
  const [records] = useApi("/attendance?date=" + day);

  return (
    <div>
      <PageTitle title="Attendance" />
      <SubMenu links={attendanceLinks} />

      <Panel title="History">
        <div className="mb-4 w-60">
          <Input label="Date" type="date" value={day} onChange={(e) => setDay(e.target.value)} />
        </div>
        <Table headers={["Member", "Phone", "Time"]}>
          {records?.map((r) => (
            <tr key={r.id}>
              <td>{r.member.fullName}</td>
              <td>{r.member.phone}</td>
              <td>{time(r.checkIn)}</td>
            </tr>
          ))}
        </Table>
        <p className="mt-4 text-gray-400">Total: {records?.length || 0}</p>
      </Panel>
    </div>
  );
}
