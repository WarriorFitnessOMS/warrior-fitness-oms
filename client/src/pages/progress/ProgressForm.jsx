// Small form to add a new weight record
import { useState } from "react";
import { api } from "../../api.js";
import { inputDate } from "../../utils/format.js";
import Input from "../../components/Input.jsx";
import Button from "../../components/Button.jsx";
import Message from "../../components/Message.jsx";

export default function ProgressForm({ memberId, onSaved }) {
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [note, setNote] = useState("");
  const [day, setDay] = useState(inputDate(new Date())); // today by default
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await api("/progress", "POST", { memberId, weight, height, note, date: day });
      setWeight("");
      setNote("");
      setDay(inputDate(new Date()));
      onSaved(); // tell the page to load the list again
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <Message error={error} />
      <div className="grid grid-cols-5 items-end gap-4">
        <Input label="Date" type="date" value={day} onChange={(e) => setDay(e.target.value)} required />
        <Input label="Weight (kg)" type="number" step="0.1" value={weight} onChange={(e) => setWeight(e.target.value)} required />
        <Input label="Height (cm)" type="number" value={height} onChange={(e) => setHeight(e.target.value)} required />
        <Input label="Note" value={note} onChange={(e) => setNote(e.target.value)} />
        <Button>Add Record</Button>
      </div>
    </form>
  );
}
