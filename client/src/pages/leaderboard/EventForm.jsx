// Form to add a member who won a bodybuilding or physique event
import { useState } from "react";
import { api } from "../../api.js";
import { inputDate } from "../../utils/format.js";
import { shrinkImage } from "../../utils/shrinkImage.js";
import Input from "../../components/Input.jsx";
import TextArea from "../../components/TextArea.jsx";
import Button from "../../components/Button.jsx";
import Message from "../../components/Message.jsx";
import MemberSearch from "../../components/MemberSearch.jsx";

export default function EventForm({ onSaved }) {
  const [memberId, setMemberId] = useState("");
  const [title, setTitle] = useState("");
  const [place, setPlace] = useState("");
  const [eventDate, setEventDate] = useState(inputDate(new Date()));
  const [description, setDescription] = useState("");
  const [photos, setPhotos] = useState([]);
  const [error, setError] = useState("");
  const [formKey, setFormKey] = useState(0); // change it to clear the member box and file box

  async function pickPhotos(e) {
    const files = [...e.target.files].slice(0, 4); // 4 photos is enough
    setPhotos(await Promise.all(files.map((f) => shrinkImage(f))));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!memberId) return setError("Please select a member");
    try {
      await api("/leaderboard/events", "POST", { memberId, title, place, eventDate, description, photos });
      setMemberId("");
      setTitle("");
      setPlace("");
      setDescription("");
      setPhotos([]);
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
      <div className="grid grid-cols-4 items-end gap-4">
        <div className="col-span-2">
          <MemberSearch key={formKey} onChange={setMemberId} />
        </div>
        <Input label="Event Date" type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} required />
        <Input label="Place" placeholder="e.g. 1st Place" value={place} onChange={(e) => setPlace(e.target.value)} required />
        <div className="col-span-4">
          <Input label="Event Title" placeholder="e.g. Mr. Colombo Bodybuilding 2026" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>
        <div className="col-span-4">
          <TextArea label="Description" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <div className="col-span-4">
          <Input key={formKey} label="Photos (up to 4)" type="file" accept="image/*" multiple onChange={pickPhotos} />
        </div>
      </div>

      {photos.length > 0 && (
        <div className="mt-4 flex gap-3">
          {photos.map((p, i) => (
            <img key={i} src={p} alt="" className="h-24 w-24 rounded-lg object-cover" />
          ))}
        </div>
      )}

      <Button className="mt-4">Add Event Winner</Button>
    </form>
  );
}
