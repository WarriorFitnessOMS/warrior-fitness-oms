// Full details of one member
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { api } from "../../api.js";
import useApi from "../../hooks/useApi.js";
import { date, money, time } from "../../utils/format.js";
import { memberStatus } from "../../utils/status.js";
import { downloadCsv } from "../../utils/csv.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Table from "../../components/Table.jsx";
import StatusPill from "../../components/StatusPill.jsx";
import Button from "../../components/Button.jsx";
import ConfirmDelete from "../../components/ConfirmDelete.jsx";
import InfoRow from "./InfoRow.jsx";

export default function MemberProfile() {
  const { id } = useParams();
  const [m, reload] = useApi("/members/" + id);
  const [asking, setAsking] = useState(false); // true while we ask "are you sure?"
  const navigate = useNavigate();

  if (!m) return <p>Loading...</p>;

  // Turn the member on or off
  async function toggle() {
    await api("/members/" + id + "/active", "PATCH");
    reload();
  }

  // Freeze or unfreeze the membership
  async function freeze() {
    try {
      await api("/members/" + id + "/freeze", "PATCH");
      reload();
    } catch (err) {
      alert(err.message);
    }
  }

  // Save this member's details, payments and check-ins as a CSV file
  function exportCsv() {
    const rows = [
      ["Member Details"],
      ["Member ID", "WF" + String(m.id).padStart(3, "0")],
      ["Name", m.fullName],
      ["Phone", m.phone],
      ["Email", m.email || "-"],
      ["Gender", m.gender],
      ["Birth Date", date(m.birthDate)],
      ["Address", m.address || "-"],
      ["Joined", date(m.joinDate)],
      ["Plan", m.plan?.name || "-"],
      ["Expiry", date(m.expiryDate)],
      ["Status", memberStatus(m)],
      [],
      ["Payments"],
      ["Transaction No", "Paid Date", "Expiry Date", "Plan", "Amount (Rs)"],
      ...m.payments.map((p) => [p.transactionNo, date(p.paidAt), date(p.expiryDate), p.plan.name, p.amount]),
      [],
      ["Last 10 Check-ins"],
      ["Date", "Time"],
      ...m.attendance.map((a) => [date(a.checkIn), time(a.checkIn)]),
    ];
    downloadCsv(m.fullName.replaceAll(" ", "-") + ".csv", rows);
  }

  // Delete the member and all their records
  async function remove() {
    await api("/members/" + id, "DELETE");
    navigate("/members");
  }

  return (
    <div>
      <PageTitle title={m.fullName}>
        <Button color="grey" onClick={exportCsv}>Export CSV</Button>
        <Link to={"/members/" + id + "/card"}><Button color="grey">Print Card</Button></Link>
        <Link to={"/members/" + id + "/edit"}><Button color="grey">Edit</Button></Link>
        <Button color={m.frozenAt ? "orange" : "grey"} onClick={freeze}>
          {m.frozenAt ? "Unfreeze" : "Freeze"}
        </Button>
        <Button color={m.active ? "red" : "orange"} onClick={toggle}>
          {m.active ? "Deactivate" : "Activate"}
        </Button>
        <Button color="red" onClick={() => setAsking(true)}>Delete</Button>
      </PageTitle>

      {asking && (
        <ConfirmDelete
          text={"All payments, check-ins, plans and progress of " + m.fullName + " will also be deleted. This cannot be undone."}
          onYes={remove}
          onNo={() => setAsking(false)}
        />
      )}

      <Panel title="Details">
        <div className="grid grid-cols-3 gap-4">
          <InfoRow label="Member ID" value={"WF" + String(m.id).padStart(3, "0")} />
          <InfoRow label="Phone" value={m.phone} />
          <InfoRow label="Email" value={m.email || "-"} />
          <InfoRow label="Gender" value={m.gender} />
          <InfoRow label="Birth Date" value={date(m.birthDate)} />
          <InfoRow label="Address" value={m.address || "-"} />
          <InfoRow label="Joined" value={date(m.joinDate)} />
          <InfoRow label="Plan" value={m.plan?.name || "-"} />
          <InfoRow label="Expiry" value={date(m.expiryDate)} />
          {m.frozenAt && <InfoRow label="Frozen Since" value={date(m.frozenAt)} />}
        </div>
        <div className="mt-4"><StatusPill status={memberStatus(m)} /></div>
      </Panel>

      <Panel title="Payments">
        <Table headers={["Paid Date", "Expiry Date", "Plan", "Amount"]}>
          {m.payments.map((p) => (
            <tr key={p.id}>
              <td>{date(p.paidAt)}</td>
              <td>{date(p.expiryDate)}</td>
              <td>{p.plan.name}</td>
              <td>{money(p.amount)}</td>
            </tr>
          ))}
        </Table>
      </Panel>

      <Panel title="Last 10 Check-ins">
        <Table headers={["Date", "Time"]}>
          {m.attendance.map((a) => (
            <tr key={a.id}>
              <td>{date(a.checkIn)}</td>
              <td>{time(a.checkIn)}</td>
            </tr>
          ))}
        </Table>
      </Panel>
    </div>
  );
}
