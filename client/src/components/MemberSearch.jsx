// One box to search a member by name or phone and pick from the list
import { useEffect, useState } from "react";
import useApi from "../hooks/useApi.js";

export default function MemberSearch({ onChange, label = "Member", startId }) {
  const [members] = useApi("/members");
  const [text, setText] = useState("");
  const [open, setOpen] = useState(false);

  // Members whose name or phone matches the typed text
  const list = members?.filter(
    (m) => m.fullName.toLowerCase().includes(text.toLowerCase()) || m.phone.includes(text)
  );

  // Show the member that came in the link (like from the due list)
  useEffect(() => {
    const m = members?.find((m) => String(m.id) === startId);
    if (m) setText(m.fullName + " (" + m.phone + ")");
  }, [members, startId]);

  // Typing clears the old choice and shows the list
  function type(e) {
    setText(e.target.value);
    setOpen(true);
    onChange("");
  }

  // Clicking a name picks that member
  function pick(m) {
    setText(m.fullName + " (" + m.phone + ")");
    setOpen(false);
    onChange(String(m.id));
  }

  return (
    <div className="relative block">
      <span className="mb-1 block font-semibold">{label}</span>
      <input
        className="w-full rounded-lg border border-line bg-page px-3 py-2 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/30"
        placeholder="Type a name or phone"
        value={text}
        onChange={type}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        required
      />
      {open && (
        <ul className="absolute z-10 mt-1 max-h-60 w-full overflow-y-auto rounded-lg border border-line bg-panel">
          {list?.map((m) => (
            <li
              key={m.id}
              onMouseDown={() => pick(m)}
              className="cursor-pointer px-3 py-2 hover:bg-brand hover:text-white"
            >
              {m.fullName} ({m.phone})
            </li>
          ))}
          {list?.length === 0 && <li className="px-3 py-2 text-gray-400">No member found</li>}
        </ul>
      )}
    </div>
  );
}
