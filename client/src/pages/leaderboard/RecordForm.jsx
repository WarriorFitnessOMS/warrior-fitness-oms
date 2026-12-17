// Form to add a new gym record for a member
import { useState } from "react";
import { api } from "../../api.js";
import { inputDate } from "../../utils/format.js";
import Input from "../../components/Input.jsx";
import Select from "../../components/Select.jsx";
import Button from "../../components/Button.jsx";
import Message from "../../components/Message.jsx";
import MemberSearch from "../../components/MemberSearch.jsx";
import { EXERCISES } from "./records.js";
import { shrinkImage } from "../../utils/shrinkImage.js";

export default function RecordForm({ onSaved }) {
  const [memberId, setMemberId] = useState("");
  const [exercise, setExercise] = useState(EXERCISES[0].name);
  const [value, setValue] = useState("");
  const [day, setDay] = useState(inputDate(new Date()));
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [formKey, setFormKey] = useState(0); // change it to clear the member box

  const [customName, setCustomName] = useState(""); // used when "Custom challenge" is picked
  const [customUnit, setCustomUnit] = useState("");

  const [photo, setPhoto] = useState(""); // profile picture of the winner

  async function pickPhoto(e) {
    const file = e.target.files[0];
    setPhoto(file ? await shrinkImage(file, 400) : "");
  }

  const custom = exercise === "custom";
  const unit = custom ? customUnit : EXERCISES.find((e) => e.name === exercise).unit;

  async function handleSubmit(e) {
    e.preventDefault();
    if (!memberId) return setError("Please select a member");
    try {
      await api("/leaderboard/records", "POST", {
        memberId,
        exercise: custom ? customName.trim() : exercise,
        value,
        unit,
        date: day,
        note,
        photo,
      });
      setMemberId("");
      setValue("");
      setNote("");
      setCustomName("");
      setCustomUnit("");
      setPhoto("");
      setError("");
      setFormKey(formKey + 1);
      onSaved();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Message error={error} />
      <div className="grid grid-cols-6 items-end gap-4">
        <div className="col-span-2">
          <MemberSearch key={formKey} onChange={setMemberId} />
        </div>
        <Select label="Challenge" value={exercise} onChange={(e) => setExercise(e.target.value)}>
          {EXERCISES.map((e) => (
            <option key={e.name}>{e.name}</option>
          ))}
          <option value="custom">Custom challenge...</option>
        </Select>
        {custom && (
          <>
            <Input label="Challenge name" placeholder="e.g. Farmer Walk" value={customName} onChange={(e) => setCustomName(e.target.value)} required />
            <Input label="Unit" placeholder="kg, reps, seconds" value={customUnit} onChange={(e) => setCustomUnit(e.target.value)} required />
          </>
        )}
        <Input label={"Result" + (unit ? " (" + unit + ")" : "")} type="number" step="0.5" min="0" value={value} onChange={(e) => setValue(e.target.value)} required />
        <Input label="Date" type="date" value={day} onChange={(e) => setDay(e.target.value)} required />
        <Input label="Note" value={note} onChange={(e) => setNote(e.target.value)} />
        <div className="col-span-2 flex items-end gap-3">
          <Input key={formKey} label="Profile Picture" type="file" accept="image/*" onChange={pickPhoto} />
          {photo && <img src={photo} className="h-12 w-12 rounded-full object-cover" />}
        </div>
      </div>
      <Button className="mt-4">Add Record</Button>
    </form>
  );
}
