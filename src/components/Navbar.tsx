import { NavLink } from "react-router-dom";
import "./Navbar.css";
import { useState } from "react";

const links = [
  { to: "/", label: "Products" },
  { to: "/users", label: "Users" },
  { to: "/jokes", label: "Jokes" },
  { to: "/videos", label: "Videos" },
  { to: "/quotes", label: "Quotes" },
  { to: "/cats", label: "Cats" },
  { to: "/meals", label: "Meals" },
  { to: "/register", label: "Register" },
  { to: "/login", label: "Login" },
  { to: "/profile", label: "Profile" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-brand">
          <img src="/logo.png" alt="FreeAPI Explorer" className="brand-logo" />
          FreeAPI <span className="brand-accent">Explorer</span>
        </NavLink>

        <button
          className="navbar-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <span className={`hamburger ${open ? "open" : ""}`} />
        </button>

        <ul className={`navbar-links ${open ? "show" : ""}`}>
          {links.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                onClick={() => setOpen(false)}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
