import Logo from "./Logo.jsx";
import { navLinks } from "../data.js";

export default function Footer() {
  return (
    <footer id="footer">
      <div className="wrap">
        <Logo />
        <div className="links">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href}>{link.label}</a>
          ))}
        </div>
        <small>&copy; {new Date().getFullYear()} Treact. All rights reserved.</small>
      </div>
    </footer>
  );
}
