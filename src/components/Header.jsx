
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NavLink } from "react-router-dom";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="container nav">
        <NavLink
          className="logo"
          to="/"
          onClick={closeMenu}
          aria-label="Cultre Boat home"
        >
          CULTRE BOAT
          <span>CREATIVE STUDIO</span>
        </NavLink>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>


        <nav
          className={`nav-links ${menuOpen ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          <NavLink
            to="/"
            end
            onClick={closeMenu}
            className={({ isActive }) => isActive ? "active" : ""}
          >
            Home
          </NavLink>

          <NavLink
            to="/social"
            onClick={closeMenu}
            className={({ isActive }) => isActive ? "active" : ""}
          >
            Social
          </NavLink>
        </nav>


        <a className="nav-cta" href="#contact" onClick={closeMenu}>
          Start a project <ArrowUpRight size={15} />
        </a>
      </div>
    </header>
  );
}
