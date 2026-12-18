// Screensaver: when nobody uses the site for 2 minutes, show the
// challenge winners, event winners and top check-ins as a slideshow.
// Moving the mouse or pressing a key closes it.
import { useEffect, useState } from "react";
import { Trophy, Medal } from "lucide-react";
import { api } from "../api.js";
import { date } from "../utils/format.js";
import logo from "../assets/logo.png";
import Laurel from "../pages/leaderboard/Laurel.jsx";
import { badgeName, challengeList, winnerFor, MEDALS } from "../pages/leaderboard/records.js";

const IDLE_TIME = 2 * 60 * 1000; // 2 minutes
const SLIDE_TIME = 7000; // each slide stays 7 seconds
const EVENTS = ["mousemove", "mousedown", "keydown", "touchstart", "wheel"];

export default function Screensaver() {
  const [show, setShow] = useState(false);
  const [slides, setSlides] = useState([]);
  const [index, setIndex] = useState(0);
  const [now, setNow] = useState(new Date());

  // Start the timer again every time the user does something
  useEffect(() => {
    let timer;
    function wake() {
      setShow(false);
      clearTimeout(timer);
      timer = setTimeout(start, IDLE_TIME);
    }
    EVENTS.forEach((e) => window.addEventListener(e, wake));
    timer = setTimeout(start, IDLE_TIME);
    return () => {
      clearTimeout(timer);
      EVENTS.forEach((e) => window.removeEventListener(e, wake));
    };
  }, []);

  // Load fresh data and make the slides
  async function start() {
    try {
      const [records, events, top] = await Promise.all([
        api("/leaderboard/records"),
        api("/leaderboard/events"),
        api("/leaderboard?period=all"),
      ]);
      const list = [];
      for (const name of challengeList(records)) {
        list.push({ type: "challenge", name, record: winnerFor(records, name) });
      }
      for (const event of events) list.push({ type: "event", event });
      if (top.length > 0) list.push({ type: "checkins", top: top.slice(0, 5) });
      if (list.length === 0) return;
      setSlides(list);
      setIndex(0);
      setShow(true);
    } catch {
      // not logged in or no internet, so no screensaver
    }
  }

  // Go to the next slide and update the clock
  useEffect(() => {
    if (!show) return;
    const slideTimer = setInterval(() => setIndex((i) => (i + 1) % slides.length), SLIDE_TIME);
    const clockTimer = setInterval(() => setNow(new Date()), 1000);
    return () => {
      clearInterval(slideTimer);
      clearInterval(clockTimer);
    };
  }, [show, slides.length]);

  if (!show) return null;
  const slide = slides[index];

  return (
    <div className="saver fixed inset-0 z-50 flex flex-col overflow-hidden bg-side">
      {/* top bar with logo and clock */}
      <div className="relative z-10 flex items-center justify-between px-12 pt-8">
        <div className="flex items-center gap-4">
          <img src={logo} alt="Warrior Fitness" className="h-14" />
          <div>
            <p className="text-2xl font-extrabold italic">
              <span className="text-brand-dark">WARRIOR</span> FITNESS
            </p>
            <p className="text-sm tracking-[0.3em] text-gray-400">HALL OF FAME</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-5xl font-extrabold tabular-nums">
            {now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}
          </p>
          <p className="text-gray-400">{now.toLocaleDateString("en-US", { weekday: "long", day: "numeric", month: "long" })}</p>
        </div>
      </div>

      {/* the slide, key makes the animation run again on every slide */}
      <div key={index} className="relative flex flex-1 items-center justify-center px-12">
        {slide.type === "challenge" && <ChallengeSlide name={slide.name} record={slide.record} />}
        {slide.type === "event" && <EventSlide event={slide.event} />}
        {slide.type === "checkins" && <CheckInSlide top={slide.top} />}
      </div>

      {/* dots and progress bar at the bottom */}
      <div className="relative z-10 flex justify-center gap-2 pb-6">
        {slides.map((_, i) => (
          <span key={i} className={"h-2 rounded-full transition-all " + (i === index ? "w-8 bg-brand" : "w-2 bg-line")} />
        ))}
      </div>
      <div key={"bar" + index} className="saver-bar h-1 bg-brand" style={{ animationDuration: SLIDE_TIME + "ms" }} />
      <p className="absolute bottom-8 left-12 text-sm text-gray-500">Move the mouse to continue</p>
    </div>
  );
}

function ChallengeSlide({ name, record }) {
  return (
    <div className="flex items-center gap-16">
      <div className="saver-pop relative flex h-80 w-80 items-center justify-center">
        <div className="saver-glow absolute inset-0 rounded-full" />
        {record.photo ? (
          <img src={record.photo} alt="" className="relative h-72 w-72 rounded-full border-4 border-brand object-cover" />
        ) : (
          <Trophy size={160} className="relative text-yellow-400" />
        )}
      </div>
      <div className="max-w-xl">
        <p className="saver-up text-lg font-bold tracking-[0.3em] text-brand" style={{ animationDelay: "0.2s" }}>
          CHALLENGE CHAMPION
        </p>
        <h2 className="saver-up text-6xl font-extrabold italic" style={{ animationDelay: "0.35s" }}>
          {badgeName(name)}
        </h2>
        <div className="saver-up my-4" style={{ animationDelay: "0.5s" }}>
          <Laurel place={1} size={110} />
        </div>
        <p className="saver-up text-4xl font-semibold" style={{ animationDelay: "0.65s" }}>
          {record.member.fullName}
        </p>
        <p className="saver-up mt-2 text-3xl font-extrabold text-brand" style={{ animationDelay: "0.8s" }}>
          {record.value} {record.unit} <span className="text-xl font-normal text-gray-400">in {name}</span>
        </p>
        <p className="saver-up mt-2 text-gray-400" style={{ animationDelay: "0.95s" }}>
          Achieved on {date(record.date)}
        </p>
      </div>
    </div>
  );
}

function EventSlide({ event }) {
  const photo = event.photos[0];
  return (
    <>
      {/* blurred photo behind everything */}
      {photo && <img src={photo} alt="" className="absolute inset-0 h-full w-full scale-110 object-cover opacity-25 blur-2xl" />}
      <div className="relative flex items-center gap-14">
        {photo ? (
          <div className="saver-pop h-[28rem] w-[36rem] overflow-hidden rounded-3xl border-4 border-brand shadow-2xl">
            <img src={photo} alt={event.title} className="saver-zoom h-full w-full object-cover" />
          </div>
        ) : (
          <Medal size={200} className="saver-pop text-yellow-400" />
        )}
        <div className="max-w-xl">
          <span className="saver-up inline-block rounded-full bg-brand px-5 py-2 text-xl font-bold" style={{ animationDelay: "0.2s" }}>
            {event.place}
          </span>
          <h2 className="saver-up mt-5 text-5xl font-extrabold italic text-brand" style={{ animationDelay: "0.35s" }}>
            {event.title}
          </h2>
          <p className="saver-up mt-4 text-4xl font-semibold" style={{ animationDelay: "0.5s" }}>
            {event.member.fullName}
          </p>
          <p className="saver-up mt-2 text-gray-400" style={{ animationDelay: "0.65s" }}>
            {date(event.eventDate)}
          </p>
          {event.photos.length > 1 && (
            <div className="saver-up mt-6 flex gap-3" style={{ animationDelay: "0.8s" }}>
              {event.photos.slice(1).map((p, i) => (
                <img key={i} src={p} alt="" className="h-24 w-24 rounded-xl object-cover" />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function CheckInSlide({ top }) {
  return (
    <div className="w-full max-w-3xl">
      <p className="saver-up text-center text-lg font-bold tracking-[0.3em] text-brand">MOST DEDICATED</p>
      <h2 className="saver-up mb-8 text-center text-6xl font-extrabold italic" style={{ animationDelay: "0.15s" }}>
        Top Check-ins
      </h2>
      {top.map((t, i) => (
        <div
          key={t.member.id}
          className="saver-up flex items-center gap-6 border-b border-line py-4"
          style={{ animationDelay: 0.3 + i * 0.15 + "s" }}
        >
          <span className={"w-16 text-4xl font-extrabold italic " + (MEDALS[i] || "text-gray-500")}>#{i + 1}</span>
          {i < 3 && <Trophy size={30} className={MEDALS[i]} />}
          <span className="flex-1 text-3xl font-semibold">{t.member.fullName}</span>
          <span className="text-3xl font-bold text-brand">{t.visits} visits</span>
        </div>
      ))}
    </div>
  );
}
