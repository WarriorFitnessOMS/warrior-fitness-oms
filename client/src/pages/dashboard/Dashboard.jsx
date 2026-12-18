// Home page with the main numbers of the gym
import { useEffect } from "react";
import { Link } from "react-router-dom";
import useApi from "../../hooks/useApi.js";
import { money, date } from "../../utils/format.js";
import Panel from "../../components/Panel.jsx";
import StatCard from "../../components/StatCard.jsx";
import Table from "../../components/Table.jsx";
import IncomeChart from "./IncomeChart.jsx";
import PeakHours from "./PeakHours.jsx";
import Clock from "./Clock.jsx";
import WhatsAppButton from "../../components/WhatsAppButton.jsx";
import Button from "../../components/Button.jsx";

// Good morning / afternoon / evening by the time now
function greeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "GOOD MORNING!";
  if (hour < 17) return "GOOD AFTERNOON!";
  return "GOOD EVENING!";
}

export default function Dashboard() {
  const [data, reload] = useApi("/dashboard");

  // Get fresh numbers every 30 seconds
  useEffect(() => {
    const timer = setInterval(reload, 30000);
    return () => clearInterval(timer);
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <div className="mb-8 flex items-start justify-between">
        <div>
          <h1 className="mb-2 text-4xl font-extrabold italic">
            <span className="text-brand">{greeting()}</span>
          </h1>
          <Clock />
        </div>
        {/* Quick way to open the QR check-in scanner */}
        <Link to="/attendance/scan">
          <Button className="px-6 py-3 text-lg text-white">Scan QR Check-in</Button>
        </Link>
      </div>

      <Panel title="Monthly Analytics">
        <div className="grid grid-cols-4 gap-4">
          <StatCard value={data.activeMembers} label="Active Members" delay={0} />
          <StatCard value={data.todayCheckIns} label="Check-ins Today" delay={100} />
          <StatCard value={data.dueSoon} label="Payments Due" delay={200} />
          <StatCard value={money(data.monthIncome)} label="Income This Month" delay={300} />
        </div>
      </Panel>

      {/* Income chart and peak hours side by side */}
      <div className="mb-6 grid grid-cols-2 gap-6">
        <Panel title="Monthly Income" inRow>
          <IncomeChart data={data.chart} />
        </Panel>
        <Panel title="Peak Hours (last 30 days)" inRow>
          <PeakHours grid={data.peakHours} />
        </Panel>
      </div>

      <Panel title="Upcoming Payments (next 7 days)">
        <Table headers={["Member", "Phone", "Plan", "Next Due Date", ""]}>
          {data.upcomingDue.map((m) => (
            <tr key={m.id}>
              <td>{m.fullName}</td>
              <td>{m.phone}</td>
              <td>{m.plan?.name || "-"}</td>
              <td>{date(m.expiryDate)}</td>
              <td><WhatsAppButton member={m} /></td>
            </tr>
          ))}
        </Table>
      </Panel>

      <Panel title="Not Seen For Over a Week">
        <Table headers={["Member", "Phone", "Last Visit", "Days Away"]}>
          {data.notComing.map((m) => (
            <tr key={m.id}>
              <td>{m.fullName}</td>
              <td>{m.phone}</td>
              <td>{m.lastVisit ? date(m.lastVisit) : "Never"}</td>
              <td className="font-bold text-red-400">{m.daysAway ?? "-"}</td>
            </tr>
          ))}
        </Table>
      </Panel>
    </div>
  );
}
