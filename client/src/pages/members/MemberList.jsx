// List of all members with a search box
import { useState } from "react";
import { Link } from "react-router-dom";
import useApi from "../../hooks/useApi.js";
import { date } from "../../utils/format.js";
import { memberStatus } from "../../utils/status.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Table from "../../components/Table.jsx";
import StatusPill from "../../components/StatusPill.jsx";
import Button from "../../components/Button.jsx";

export default function MemberList() {
  const [search, setSearch] = useState("");
  const [members] = useApi("/members?search=" + search);

  return (
    <div>
      <PageTitle title="Members">
        <Link to="/members/new">
          <Button>+ Add Member</Button>
        </Link>
      </PageTitle>

      <Panel>
        <input
          placeholder="Search by name or phone"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mb-4 w-full rounded-lg border border-line bg-page px-3 py-2 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
        />

        <Table headers={["ID", "Name", "Phone", "Plan", "Expiry", "Status", ""]}>
          {members?.map((m) => (
            <tr key={m.id}>
              <td>WF{String(m.id).padStart(3, "0")}</td>
              <td>{m.fullName}</td>
              <td>{m.phone}</td>
              <td>{m.plan?.name || "-"}</td>
              <td>{date(m.expiryDate)}</td>
              <td><StatusPill status={memberStatus(m)} /></td>
              <td><Link to={"/members/" + m.id} className="text-brand hover:underline">View</Link></td>
            </tr>
          ))}
        </Table>
      </Panel>
    </div>
  );
}
