// Members who did not pay, are expired, or expire within 7 days
import { Link } from "react-router-dom";
import useApi from "../../hooks/useApi.js";
import { date } from "../../utils/format.js";
import { memberStatus } from "../../utils/status.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Table from "../../components/Table.jsx";
import StatusPill from "../../components/StatusPill.jsx";
import SubMenu from "../../components/SubMenu.jsx";
import paymentLinks from "./paymentLinks.js";
import WhatsAppButton from "../../components/WhatsAppButton.jsx";

export default function DueList() {
  const [members] = useApi("/payments/due");

  return (
    <div>
      <PageTitle title="Payments" />
      <SubMenu links={paymentLinks} />
      <Panel title="Due List">
        <Table headers={["Name", "Phone", "Plan", "Expiry", "Status", ""]}>
          {members?.map((m) => (
            <tr key={m.id}>
              <td>{m.fullName}</td>
              <td>{m.phone}</td>
              <td>{m.plan?.name || "-"}</td>
              <td>{date(m.expiryDate)}</td>
              <td><StatusPill status={memberStatus(m)} /></td>
              <td className="flex items-center gap-3">
                <Link to={"/payments/new?member=" + m.id} className="text-brand hover:underline">Pay</Link>
                <WhatsAppButton member={m} />
              </td>
            </tr>
          ))}
        </Table>
      </Panel>
    </div>
  );
}
