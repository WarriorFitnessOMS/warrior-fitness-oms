// Login page for the admin
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { api } from "../../api.js";
import logo from "../../assets/logo.png";
import background from "../../assets/login-bg.jpg";
import Input from "../../components/Input.jsx";
import Button from "../../components/Button.jsx";
import Message from "../../components/Message.jsx";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const data = await api("/auth/login", "POST", { username, password });
      localStorage.setItem("token", data.token);
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div
      className="flex min-h-screen items-center justify-center bg-cover bg-center p-6"
      style={{ backgroundImage: "url(" + background + ")" }}
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl border border-brand/60 bg-panel/90 p-10 shadow-[0_0_40px_rgba(255,90,31,0.15)]"
      >
        <img src={logo} alt="Warrior Fitness" className="mx-auto h-36" />
        <h1 className="my-6 text-center text-4xl font-extrabold italic text-brand">Sign In</h1>

        <Message error={error} />

        <div className="space-y-4">
          <Input label="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <Button className="w-full">Login</Button>
        </div>
      </form>
    </div>
  );
}
