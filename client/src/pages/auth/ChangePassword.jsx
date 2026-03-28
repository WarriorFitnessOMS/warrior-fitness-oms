// Page to change the admin password
import { useState } from "react";
import { api } from "../../api.js";
import PageTitle from "../../components/PageTitle.jsx";
import Panel from "../../components/Panel.jsx";
import Input from "../../components/Input.jsx";
import Button from "../../components/Button.jsx";
import Message from "../../components/Message.jsx";

export default function ChangePassword() {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    try {
      const data = await api("/auth/password", "PUT", { oldPassword, newPassword });
      setSuccess(data.message);
      setOldPassword("");
      setNewPassword("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="max-w-lg">
      <PageTitle title="Change Password" />
      <Panel>
        <Message error={error} success={success} />
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Old Password" type="password" value={oldPassword} onChange={(e) => setOldPassword(e.target.value)} required />
          <Input label="New Password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} required />
          <Button>Save</Button>
        </form>
      </Panel>
    </div>
  );
}
