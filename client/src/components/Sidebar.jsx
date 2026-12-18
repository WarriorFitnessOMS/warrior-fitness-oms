// Black menu on the left side
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Users, Tags, Wallet, CalendarCheck,
  Dumbbell, Salad, TrendingUp, Trophy, KeyRound, LogOut,
} from "lucide-react";
import Logo from "./Logo.jsx";

const links = [
  { to: "/", text: "Dashboard", icon: LayoutDashboard },
  { to: "/members", text: "Members", icon: Users },
  { to: "/plans", text: "Plans", icon: Tags },
  { to: "/payments", text: "Payments", icon: Wallet },
  { to: "/attendance", text: "Attendance", icon: CalendarCheck },
  { to: "/workouts", text: "Workouts", icon: Dumbbell },
  { to: "/meals", text: "Meal Plans", icon: Salad },
  { to: "/progress", text: "Progress", icon: TrendingUp },
  { to: "/leaderboard", text: "Leaderboard", icon: Trophy },
  { to: "/password", text: "Change Password", icon: KeyRound },
];

export default function Sidebar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <aside className="no-print fixed inset-y-0 left-0 flex w-64 flex-col bg-side py-8 pl-6 shadow-[4px_0_25px_rgba(220,38,38,0.45)]">
      <Logo />

      <nav className="mt-12 flex flex-col gap-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) =>
              "flex items-center gap-3 px-3 py-2 font-semibold transition-all " +
              (isActive ? "bg-brand" : "hover:translate-x-1 hover:text-brand")
            }
          >
            <link.icon size={20} />
            {link.text}
          </NavLink>
        ))}

        <button onClick={logout} className="flex items-center gap-3 px-3 py-2 font-semibold transition-all hover:translate-x-1 hover:text-brand">
          <LogOut size={20} />
          Logout
        </button>
      </nav>

      <p className="mt-auto pr-6 text-center text-xs text-gray-400">
        Warrior Fitness OMS
        <br />
        Version 1.0
      </p>
    </aside>
  );
}
