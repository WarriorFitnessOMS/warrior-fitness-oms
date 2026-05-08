// Form for adding or editing a plan
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Input from "../../components/Input.jsx";
import Button from "../../components/Button.jsx";
import Message from "../../components/Message.jsx";

const empty = { name: "", price: "", durationDays: "", description: "" };

export default function PlanForm() {
  const { id } = useParams();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // When editing, find the plan and fill the form
  useEffect(() => {
    if (id) {
      api("/plans").then((plans) => {
        const plan = plans.find((p) => p.id === Number(id));
        setForm({ ...plan, description: plan.description || "" });
      });
    }
  }, [id]);

  function change(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      if (id) await api("/plans/" + id, "PUT", form);
      else await api("/plans", "POST", form);
      navigate("/plans");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-lg">
      <PageTitle title={id ? "Edit Plan" : "Add Plan"} />
      <Panel>
        <Message error={error} />
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Plan Name" name="name" value={form.name} onChange={change} required />
          <Input label="Price (Rs.)" name="price" type="number" min="1" value={form.price} onChange={change} required />
          <Input label="Duration (days)" name="durationDays" type="number" min="1" value={form.durationDays} onChange={change} required />
          <Input label="Description" name="description" value={form.description} onChange={change} />
          <Button>Save</Button>
        </form>
      </Panel>
    </div>
  );
}
