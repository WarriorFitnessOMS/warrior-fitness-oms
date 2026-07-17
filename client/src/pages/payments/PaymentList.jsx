// All payments, newest first
import { Link } from "react-router-dom";
import useApi from "../../hooks/useApi.js";
import { money, date } from "../../utils/format.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Table from "../../components/Table.jsx";
import SubMenu from "../../components/SubMenu.jsx";
import paymentLinks from "./paymentLinks.js";

export default function PaymentList() {
  const [payments] = useApi("/payments");

  return (
    <div>
      <PageTitle title="Payments" />
      <SubMenu links={paymentLinks} />
      <Panel>
        <Table headers={["Transaction No", "Member", "Plan", "Amount", "Paid Date", "Expiry Date", ""]}>
          {payments?.map((p) => (
            <tr key={p.id}>
              <td>{p.transactionNo}</td>
              <td>{p.member.fullName}</td>
              <td>{p.plan.name}</td>
              <td>{money(p.amount)}</td>
              <td>{date(p.paidAt)}</td>
              <td>{date(p.expiryDate)}</td>
              <td><Link to={"/payments/" + p.id + "/receipt"} className="text-brand hover:underline">Receipt</Link></td>
            </tr>
          ))}
        </Table>
      </Panel>
    </div>
  );
}
