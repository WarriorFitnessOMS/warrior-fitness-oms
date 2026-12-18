// Leaderboard first page: challenge winner badges, event winners and most check-ins
import { Trophy } from "lucide-react";
import useApi from "../../hooks/useApi.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import SubMenu from "../../components/SubMenu.jsx";
import leaderboardLinks from "./leaderboardLinks.js";
import BadgeCard from "./BadgeCard.jsx";
import EventCard from "./EventCard.jsx";
import { MEDALS, challengeList, winnerFor } from "./records.js";

export default function Leaderboard() {
  const [allTime] = useApi("/leaderboard?period=all");
  const [lastMonth] = useApi("/leaderboard?period=last");
  const [records] = useApi("/leaderboard/records");
  const [events] = useApi("/leaderboard/events");
  const now = new Date();
  const month = new Date(now.getFullYear(), now.getMonth() - 1, 1).toLocaleString("en-US", { month: "long", year: "numeric" });

  return (
    <div>
      <PageTitle title="Leaderboard" />
      <SubMenu links={leaderboardLinks} />

      <Panel title="Challenge Winners">
        {records?.length === 0 && <p className="text-gray-400">No challenge records yet.</p>}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {records &&
            challengeList(records).map((name) => (
              <BadgeCard key={name} exercise={name} first={winnerFor(records, name)} />
            ))}
        </div>
      </Panel>

      <Panel title="Event Winners">
        {events?.length === 0 && <p className="text-gray-400">No event winners yet.</p>}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {events?.map((e) => (
            <EventCard key={e.id} event={e} />
          ))}
        </div>
      </Panel>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Panel title="Most Check-ins - All Time" inRow>
          <CheckInList top={allTime} />
        </Panel>
        <Panel title={"Most Check-ins - " + month} inRow>
          <CheckInList top={lastMonth} />
        </Panel>
      </div>
    </div>
  );
}

// Top 10 members by check-ins
function CheckInList({ top }) {
  if (top?.length === 0) return <p className="text-gray-400">No check-ins yet.</p>;
  return (
    <ol>
      {top?.map((t, i) => (
        <li key={t.member.id} className="flex items-center gap-4 border-b border-line py-2 last:border-0">
          <span className={"w-10 text-2xl font-extrabold italic " + (MEDALS[i] || "text-gray-500")}>#{i + 1}</span>
          {i < 3 && <Trophy size={22} className={MEDALS[i]} />}
          <span className="flex-1 text-lg font-semibold">{t.member.fullName}</span>
          <span className="text-lg font-bold text-brand">{t.visits} visits</span>
        </li>
      ))}
    </ol>
  );
}
