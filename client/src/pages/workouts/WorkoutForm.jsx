// Form for adding or editing a workout plan with exercise rows
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Input from "../../components/Input.jsx";
import TextArea from "../../components/TextArea.jsx";
import Button from "../../components/Button.jsx";
import Message from "../../components/Message.jsx";
import MemberSelect from "../../components/MemberSelect.jsx";
import Select from "../../components/Select.jsx";
import { DAYS, emptyExercise } from "./exercises.js";

// Small box style used inside the exercise table
const box = "w-full rounded-lg border border-line bg-page px-2 py-2 outline-none focus:border-brand";

export default function WorkoutForm() {
  const { id } = useParams();
  const [common, setCommon] = useState(true); // true = pre-configured plan for many members
  const [memberId, setMemberId] = useState("");
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [exercises, setExercises] = useState([emptyExercise()]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // When editing, load the workout and fill the form
  useEffect(() => {
    if (id) {
      api("/workouts/" + id).then((w) => {
        setCommon(w.common);
        setMemberId(w.members[0]?.id || "");
        setTitle(w.title);
        setDetails(w.details || "");
        setExercises(w.exercises.map((e) => ({ ...e, weight: e.weight ?? "" })));
      });
    }
  }, [id]);

  // Change one field in one row
  function change(index, field, value) {
    setExercises(exercises.map((e, i) => (i === index ? { ...e, [field]: value } : e)));
  }

  // New row uses the same day as the last row
  function addRow() {
    const last = exercises[exercises.length - 1];
    setExercises([...exercises, emptyExercise(last ? last.day : "Monday")]);
  }

  function removeRow(index) {
    setExercises(exercises.filter((_, i) => i !== index));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const body = { common, memberId, title, details, exercises };
    try {
      if (id) await api("/workouts/" + id, "PUT", body);
      else await api("/workouts", "POST", body);
      navigate("/workouts");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-5xl">
      <PageTitle title={id ? "Edit Workout" : "Add Workout"} />
      <Panel>
        <Message error={error} />
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Select label="Plan type" value={common ? "common" : "custom"} onChange={(e) => setCommon(e.target.value === "common")}>
              <option value="common">Pre-configured (many members can use it)</option>
              <option value="custom">Custom (for one member)</option>
            </Select>
            <Input label="Title" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          {/* A custom plan is given to one member straight away */}
          {!common && <MemberSelect value={memberId} onChange={setMemberId} />}

          <div>
            <span className="mb-1 block font-semibold">Exercises</span>
            <table className="w-full text-left">
              <thead>
                <tr className="text-sm text-brand">
                  <th className="pb-2">Day</th>
                  <th className="pb-2">Exercise</th>
                  <th className="pb-2">Sets</th>
                  <th className="pb-2">Reps</th>
                  <th className="pb-2">Weight (kg)</th>
                  <th></th>
                </tr>
              </thead>
              <tbody className="[&_td]:pb-2 [&_td]:pr-2">
                {exercises.map((ex, i) => (
                  <tr key={i}>
                    <td className="w-36">
                      <select className={box} value={ex.day} onChange={(e) => change(i, "day", e.target.value)}>
                        {DAYS.map((d) => <option key={d}>{d}</option>)}
                      </select>
                    </td>
                    <td><input className={box} value={ex.name} onChange={(e) => change(i, "name", e.target.value)} placeholder="Bench Press" required /></td>
                    <td className="w-20"><input className={box} type="number" min="1" value={ex.sets} onChange={(e) => change(i, "sets", e.target.value)} required /></td>
                    <td className="w-28"><input className={box} value={ex.reps} onChange={(e) => change(i, "reps", e.target.value)} placeholder="10" required /></td>
                    <td className="w-28"><input className={box} type="number" min="0" step="0.5" value={ex.weight} onChange={(e) => change(i, "weight", e.target.value)} placeholder="-" /></td>
                    <td className="w-16"><button type="button" onClick={() => removeRow(i)} className="text-red-400 hover:underline">Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-1 text-sm text-gray-400">Leave weight empty for body weight exercises.</p>
            <Button type="button" color="grey" className="mt-2" onClick={addRow}>+ Add Exercise</Button>
          </div>

          <TextArea label="Notes (optional)" rows={3} value={details} onChange={(e) => setDetails(e.target.value)} />
          <Button>Save</Button>
        </form>
      </Panel>
    </div>
  );
}
