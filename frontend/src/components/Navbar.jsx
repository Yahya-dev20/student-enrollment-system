import { BookOpen, ClipboardList, Home, Menu, Users, X } from "lucide-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/", label: "Accueil", icon: Home },
  { to: "/students", label: "Etudiants", icon: Users },
  { to: "/courses", label: "Cours", icon: BookOpen },
  { to: "/enrollment", label: "Inscriptions", icon: ClipboardList },
];

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav className="topbar">
      <div className="topbar-inner">
        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">
            <ClipboardList size={18} />
          </span>
          <span>InscripSys</span>
        </Link>

        <button className="menu-btn" type="button" onClick={() => setOpen((value) => !value)} aria-label="Toggle menu">
          {open ? <X size={19} /> : <Menu size={19} />}
        </button>

        <div className={`nav-links ${open ? "is-open" : ""}`}>
          {links.map(({ to, label, icon: Icon }) => {
            const active = pathname === to;
            return (
              <Link key={to} to={to} className={`nav-link ${active ? "active" : ""}`} onClick={() => setOpen(false)}>
                <Icon size={15} />
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
