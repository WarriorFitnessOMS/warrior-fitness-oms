// Pop-up box to edit one challenge record from the history page
import { useState } from "react";
import { createPortal } from "react-dom";
import { api } from "../../api.js";
import { inputDate } from "../../utils/format.js";
import { shrinkImage } from "../../utils/shrinkImage.js";
import Input from "../../components/Input.jsx";
import Button from "../../components/Button.jsx";
import Message from "../../components/Message.jsx";

export default function EditRecord({ record, onSaved, onClose }) {
  const [value, setValue] = useState(record.value);
  const [day, setDay] = useState(inputDate(record.date));
  const [note, setNote] = useState(record.note || "");
  const [photo, setPhoto] = useState(record.photo || "");
  const [error, setError] = useState("");

  async function pickPhoto(e) {
    const file = e.target.files[0];
    if (file) setPhoto(await shrinkImage(file, 400));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await api("/leaderboard/records/" + record.id, "PUT", { value, date: day, note, photo });
      onSaved();
    } catch (err) {
      setError(err.message);
    }
  }

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60" onClick={onClose}>
      <form onSubmit={handleSubmit} className="fade-in w-[28rem] space-y-4 rounded-2xl border border-line bg-panel p-6" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-xl font-bold">Edit Record</h2>
        <p className="text-gray-400">
          {record.member.fullName} - {record.exercise}
        </p>
        <Message error={error} />
        <Input label={"Result (" + record.unit + ")"} type="number" step="0.5" min="0" value={value} onChange={(e) => setValue(e.target.value)} required />
        <Input label="Date" type="date" value={day} onChange={(e) => setDay(e.target.value)} required />
        <Input label="Note" value={note} onChange={(e) => setNote(e.target.value)} />
        <div className="flex items-end gap-3">
          <Input label="Profile Picture" type="file" accept="image/*" onChange={pickPhoto} />
          {photo && <img src={photo} alt="" className="h-12 w-12 rounded-full object-cover" />}
        </div>
        {photo && (
          <button type="button" onClick={() => setPhoto("")} className="text-sm text-red-400 hover:underline">
            Remove picture
          </button>
        )}
        <div className="flex justify-end gap-3">
          <Button type="button" color="grey" onClick={onClose}>Cancel</Button>
          <Button>Save</Button>
        </div>
      </form>
    </div>,
    document.body
  );
}
