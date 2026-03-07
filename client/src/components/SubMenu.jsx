// Small tab links inside a page (like Payments > Due List)
import { NavLink } from "react-router-dom";

export default function SubMenu({ links }) {
  return (
    <div className="no-print mb-6 flex gap-2">
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end
          className={({ isActive }) =>
            "rounded-full px-4 py-1.5 text-sm font-semibold transition-colors " +
            (isActive ? "bg-brand" : "bg-panel hover:text-brand")
          }
        >
          {link.text}
        </NavLink>
      ))}
    </div>
  );
}
