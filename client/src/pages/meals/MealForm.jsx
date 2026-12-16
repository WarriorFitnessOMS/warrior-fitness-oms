// Form for adding or editing a meal plan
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
import { mealLines } from "./mealLines.js";

// Small box style used inside the meal table
const box = "w-full rounded-lg border border-line bg-page px-2 py-2 outline-none focus:border-brand";

export default function MealForm() {
  const { id } = useParams();
  const [common, setCommon] = useState(true); // true = pre-configured plan for many members
  const [memberId, setMemberId] = useState("");
  const [title, setTitle] = useState("");
  const [rows, setRows] = useState([{ title: "", food: "" }]); // one row = one meal time
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // When editing, load the meal plan and fill the form
  useEffect(() => {
    if (id) {
      api("/meals/" + id).then((d) => {
        setCommon(d.common);
        setMemberId(d.members[0]?.id || "");
        setTitle(d.title);
        // Lines with a meal time go to the table, the others go to notes
        const lines = mealLines(d.details);
        setRows(lines.filter((m) => m.title && !m.title.startsWith("Note")));
        setNotes(lines.filter((m) => !m.title || m.title.startsWith("Note"))
          .map((m) => (m.title ? m.title + ": " + m.food : m.food)).join("\n"));
      });
    }
  }, [id]);

  // Change one field in one row
  function change(index, field, value) {
    setRows(rows.map((r, i) => (i === index ? { ...r, [field]: value } : r)));
  }

  function addRow() {
    setRows([...rows, { title: "", food: "" }]);
  }

  function removeRow(index) {
    setRows(rows.filter((_, i) => i !== index));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (rows.length === 0) return setError("Add at least one meal");
    // Save as lines like "Breakfast (7.00 am): eggs, bread", notes at the end
    const details = rows.map((r) => r.title + ": " + r.food).join("\n") + (notes.trim() ? "\n" + notes.trim() : "");
    const body = { common, memberId, title, details };
    try {
      if (id) await api("/meals/" + id, "PUT", body);
      else await api("/meals", "POST", body);
      navigate("/meals");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-5xl">
      <PageTitle title={id ? "Edit Meal Plan" : "Add Meal Plan"} />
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
            <span className="mb-1 block font-semibold">Meals</span>
            <table className="w-full text-left">
              <thead>
                <tr className="text-sm text-brand">
                  <th className="pb-2">Meal Time</th>
                  <th className="pb-2">Food</th>
                  <th></th>
                </tr>
              </thead>
              <tbody className="[&_td]:pb-2 [&_td]:pr-2">
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td className="w-64"><input className={box} value={r.title} onChange={(e) => change(i, "title", e.target.value)} placeholder="Breakfast (7.00 am)" required /></td>
                    <td><input className={box} value={r.food} onChange={(e) => change(i, "food", e.target.value)} placeholder="2 eggs, 2 slices of bread" required /></td>
                    <td className="w-16"><button type="button" onClick={() => removeRow(i)} className="text-red-400 hover:underline">Remove</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <Button type="button" color="grey" className="mt-2" onClick={addRow}>+ Add Meal</Button>
          </div>

          <TextArea label="Notes (optional)" rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
          <Button>Save</Button>
        </form>
      </Panel>
    </div>
  );
}
