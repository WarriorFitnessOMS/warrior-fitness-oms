// Card of one bodybuilding or physique event winner
import { useState } from "react";
import { Medal } from "lucide-react";
import { date } from "../../utils/format.js";

export default function EventCard({ event }) {
  const [photo, setPhoto] = useState(0); // which photo is shown big

  return (
    <div className="card overflow-hidden rounded-2xl border border-line bg-page/60">
      {event.photos.length > 0 ? (
        <img src={event.photos[photo]} alt={event.title} className="h-64 w-full object-cover" />
      ) : (
        <div className="flex h-40 items-center justify-center bg-line/40">
          <Medal size={60} className="text-yellow-400" />
        </div>
      )}

      {/* small photos to change the big one */}
      {event.photos.length > 1 && (
        <div className="flex gap-2 px-5 pt-3">
          {event.photos.map((p, i) => (
            <img
              key={i}
              src={p}
              alt=""
              onClick={() => setPhoto(i)}
              className={"h-12 w-12 cursor-pointer rounded-md object-cover " + (i === photo ? "ring-2 ring-brand" : "opacity-60")}
            />
          ))}
        </div>
      )}

      <div className="p-5">
        <span className="rounded-full bg-brand px-3 py-1 text-xs font-bold">{event.place}</span>
        <h3 className="mt-3 text-2xl font-extrabold italic text-brand">{event.title}</h3>
        <p className="text-lg font-semibold">{event.member.fullName}</p>
        <p className="text-xs text-gray-400">{date(event.eventDate)}</p>
        {event.description && <p className="mt-3 whitespace-pre-line text-gray-300">{event.description}</p>}
      </div>
    </div>
  );
}
