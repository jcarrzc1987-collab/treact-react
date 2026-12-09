import { useEffect, useState } from "react";
import Icon from "./Icon.jsx";
import Logo from "./Logo.jsx";
import { navLinks } from "../data.js";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  // While the menu is open, the Escape key closes it.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header>
      <div className="wrap nav">
        <Logo />
        <button
          className="menu-btn"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="navLinks"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? "close" : "menu"} size={28} />
        </button>
        <nav className={`nav-links${menuOpen ? " open" : ""}`} id="navLinks">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} onClick={closeMenu}>
              {link.label}
            </a>
          ))}
          <a href="#" className="login" onClick={closeMenu}>Login</a>
          <a href="#hero" className="signup" onClick={closeMenu}>Sign Up</a>
        </nav>
      </div>
    </header>
  );
}
