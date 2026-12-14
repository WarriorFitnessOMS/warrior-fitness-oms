// One form for adding a new member and editing an old one
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api.js";
import { inputDate } from "../../utils/format.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Input from "../../components/Input.jsx";
import Select from "../../components/Select.jsx";
import Button from "../../components/Button.jsx";
import Message from "../../components/Message.jsx";

const empty = { fullName: "", phone: "", email: "", gender: "Male", birthDate: "", address: "", joinDate: inputDate(new Date()) };

export default function MemberForm() {
  const { id } = useParams(); // id is there only when editing
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // When editing, fill the form with the old data
  useEffect(() => {
    if (id) {
      api("/members/" + id).then((m) =>
        setForm({ ...m, birthDate: inputDate(m.birthDate), joinDate: inputDate(m.joinDate), email: m.email || "", address: m.address || "" })
      );
    }
  }, [id]);

  // Update one field when the user types
  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const saved = id
        ? await api("/members/" + id, "PUT", form)
        : await api("/members", "POST", form);
      navigate("/members/" + saved.id);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-3xl">
      <PageTitle title={id ? "Edit Member" : "Add Member"} />
      <Panel>
        <Message error={error} />
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
          <Input label="Full Name" name="fullName" value={form.fullName} onChange={change} required />
          <Input label="Phone" name="phone" value={form.phone} onChange={change} pattern="0[0-9]{9}" title="10 digits, like 0771234567" required />
          <Input label="Email" name="email" type="email" value={form.email} onChange={change} />
          <Select label="Gender" name="gender" value={form.gender} onChange={change}>
            <option>Male</option>
            <option>Female</option>
          </Select>
          <Input label="Birth Date" name="birthDate" type="date" value={form.birthDate} onChange={change} />
          <Input label="Enroll Date" name="joinDate" type="date" value={form.joinDate} onChange={change} required />
          <div className="col-span-2">
            <Input label="Address" name="address" value={form.address} onChange={change} />
          </div>
          <Button className="w-40">Save</Button>
        </form>
      </Panel>
    </div>
  );
}
