// All the pages of the website and their links
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import Login from "./pages/auth/Login.jsx";
import ChangePassword from "./pages/auth/ChangePassword.jsx";
import Dashboard from "./pages/dashboard/Dashboard.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />

      {/* Every page below needs login */}
      <Route element={<ProtectedRoute><Layout /></ProtectedRoute>}>
        <Route path="/" element={<Dashboard />} />

        <Route path="/password" element={<ChangePassword />} />
      </Route>
    </Routes>
  );
}
