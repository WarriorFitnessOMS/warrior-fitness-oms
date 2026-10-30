// Page frame: sidebar on the left, page content on the right
import { Outlet, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import Screensaver from "./Screensaver.jsx";

export default function Layout() {
  const location = useLocation();

  return (
    <div>
      <Sidebar />
      <Screensaver />
      <main className="ml-64 min-h-screen p-10 print:m-0 print:p-0">
        <div key={location.pathname} className="fade-in">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
