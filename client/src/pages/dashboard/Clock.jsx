// Today's date and a clock (hours and minutes)
import { useEffect, useState } from "react";

export default function Clock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="flex items-center gap-2 text-gray-400">
      <span className="live-dot h-2.5 w-2.5 rounded-full bg-green-500" />
      {now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
      <span className="font-semibold text-white">{now.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" })}</span>
    </p>
  );
}
