// Income for each month of a year
import { useState } from "react";
import useApi from "../../hooks/useApi.js";
import { money } from "../../utils/format.js";
import { downloadCsv } from "../../utils/csv.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Table from "../../components/Table.jsx";
import Input from "../../components/Input.jsx";
import Button from "../../components/Button.jsx";
import SubMenu from "../../components/SubMenu.jsx";
import paymentLinks from "./paymentLinks.js";

const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export default function IncomeReport() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [report] = useApi("/payments/report?year=" + year);

  // Save the report as a CSV file
  function exportCsv() {
    const rows = [["Month", "Income (Rs)"]];
    report.months.forEach((amount, i) => rows.push([monthNames[i] + " " + year, amount]));
    rows.push(["Total", report.total]);
    downloadCsv("income-report-" + year + ".csv", rows);
  }

  return (
    <div>
      <PageTitle title="Payments" />
      <SubMenu links={paymentLinks} />
      <Panel title="Income Report">
        <div className="mb-4 flex items-end gap-4">
          <div className="w-40">
            <Input label="Year" type="number" value={year} onChange={(e) => setYear(e.target.value)} />
          </div>
          <Button color="grey" onClick={exportCsv} disabled={!report}>Export CSV</Button>
        </div>

        <Table headers={["Month", "Income"]}>
          {report?.months.map((amount, i) => (
            <tr key={i}>
              <td>{monthNames[i]}</td>
              <td>{money(amount)}</td>
            </tr>
          ))}
        </Table>
        <p className="mt-4 text-2xl font-bold text-brand">Total: {report ? money(report.total) : "-"}</p>
      </Panel>
    </div>
  );
}
