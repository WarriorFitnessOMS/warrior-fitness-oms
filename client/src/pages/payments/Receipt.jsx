// Printable receipt for one payment
import { useParams } from "react-router-dom";
import useApi from "../../hooks/useApi.js";
import { money, date, time } from "../../utils/format.js";
import Logo from "../../components/Logo.jsx";
import Button from "../../components/Button.jsx";

// Style for the table cells
const cell = "border-b border-gray-200 px-3 py-2";

export default function Receipt() {
  const { id } = useParams();
  const [p] = useApi("/payments/" + id);

  if (!p) return <p>Loading...</p>;

  return (
    <div className="max-w-3xl rounded-3xl bg-white p-8 text-black">
      {/* Top part: gym logo on the left, receipt number and date on the right */}
      <div className="flex items-start justify-between border-b-4 border-orange-500 pb-4">
        <Logo />
        <div className="text-right">
          <h2 className="text-3xl font-extrabold tracking-wide">RECEIPT</h2>
          <p className="text-sm text-gray-600">Receipt No: <b>{p.transactionNo}</b></p>
          <p className="text-sm text-gray-600">Date: {date(p.paidAt)} {time(p.paidAt)}</p>
        </div>
      </div>

      {/* Who paid and how */}
      <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="mb-1 font-bold uppercase text-gray-500">Received From</p>
          <p className="text-base font-bold">{p.member.fullName}</p>
          <p>Phone: {p.member.phone}</p>
          {p.member.email && <p>Email: {p.member.email}</p>}
          {p.member.address && <p>{p.member.address}</p>}
        </div>
        <div className="text-right">
          <p className="mb-1 font-bold uppercase text-gray-500">Payment Details</p>
          <p>Method: {p.method}</p>
          <p>Status: <b className="text-green-700">PAID</b></p>
        </div>
      </div>

      {/* What the member paid for */}
      <table className="mt-6 w-full border-collapse text-left text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className={cell}>#</th>
            <th className={cell}>Description</th>
            <th className={cell}>Valid Until</th>
            <th className={cell + " text-center"}>Qty</th>
            <th className={cell + " text-right"}>Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className={cell}>1</td>
            <td className={cell}>
              <b>{p.plan.name}</b>
              <p className="text-gray-500">{p.plan.durationDays} day membership</p>
            </td>
            <td className={cell}>{date(p.expiryDate)}</td>
            <td className={cell + " text-center"}>1</td>
            <td className={cell + " text-right"}>{money(p.amount)}</td>
          </tr>
        </tbody>
      </table>

      {/* Totals */}
      <div className="mt-4 ml-auto w-64 text-sm">
        <p className="flex justify-between py-1"><span>Subtotal</span><span>{money(p.amount)}</span></p>
        <p className="flex justify-between border-t-2 border-black py-1 text-lg font-bold"><span>Total</span><span>{money(p.amount)}</span></p>
        <p className="flex justify-between py-1"><span>Amount Paid</span><span>{money(p.amount)}</span></p>
        <p className="flex justify-between py-1"><span>Balance Due</span><span>{money(0)}</span></p>
      </div>

      {p.note && <p className="mt-4 text-sm"><b>Note:</b> {p.note}</p>}

      {/* Thank you note */}
      <p className="mt-12 text-sm text-gray-500">Thank you for training with Warrior Fitness!</p>

      <Button className="no-print mt-6 text-white" onClick={() => window.print()}>Print</Button>
    </div>
  );
}
