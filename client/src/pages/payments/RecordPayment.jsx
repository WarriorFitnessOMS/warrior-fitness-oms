// Record a cash payment from a member
import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { api } from "../../api.js";
import useApi from "../../hooks/useApi.js";
import { money, inputDateTime } from "../../utils/format.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Select from "../../components/Select.jsx";
import Input from "../../components/Input.jsx";
import Button from "../../components/Button.jsx";
import Message from "../../components/Message.jsx";
import MemberSearch from "../../components/MemberSearch.jsx";
import SubMenu from "../../components/SubMenu.jsx";
import paymentLinks from "./paymentLinks.js";

export default function RecordPayment() {
  const [params] = useSearchParams(); // the due list can send ?member=5
  const [memberId, setMemberId] = useState(params.get("member") || "");
  const [planId, setPlanId] = useState("");
  const [note, setNote] = useState("");
  const [paidAt, setPaidAt] = useState(inputDateTime());
  const [error, setError] = useState("");
  const [plans] = useApi("/plans");
  const navigate = useNavigate();

  const plan = plans?.find((p) => p.id === Number(planId));

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const payment = await api("/payments", "POST", { memberId, planId, note, paidAt: new Date(paidAt) });
      navigate("/payments/" + payment.id + "/receipt");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <PageTitle title="Payments" />
      <SubMenu links={paymentLinks} />
      <div className="max-w-lg">
        <Panel title="Record Cash Payment">
          <Message error={error} />
          <form onSubmit={handleSubmit} className="space-y-4">
            <MemberSearch onChange={setMemberId} startId={params.get("member")} />
            <Select label="Plan" value={planId} onChange={(e) => setPlanId(e.target.value)} required>
              <option value="">Select a plan</option>
              {plans?.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </Select>
            <Input label="Paid Date and Time" type="datetime-local" value={paidAt} onChange={(e) => setPaidAt(e.target.value)} required />
            <Input label="Note" value={note} onChange={(e) => setNote(e.target.value)} />
            <p className="text-2xl font-bold text-brand">Amount: {plan ? money(plan.price) : "-"}</p>
            <Button>Save Payment</Button>
          </form>
        </Panel>
      </div>
    </div>
  );
}
