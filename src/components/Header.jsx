import { useContext, useState } from "react";
import { NavLink } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import styles from "./Header.module.css";

const NAV_ITEMS = [
  { to: "/", label: "Profile" },
  { to: "/gallery", label: "Gallery" },
  { to: "/guestbook", label: "Guestbook" },
];

function Header() {
  const { theme, dispatch } = useContext(ThemeContext);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/" className={styles.brand} onClick={closeMenu} aria-label="JL.dev home">
          JL<span className={styles.dot}>.</span>dev
        </NavLink>

        <button
          type="button"
          className={styles.menuBtn}
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav id="site-nav" aria-label="Main" className={menuOpen ? `${styles.nav} ${styles.navOpen}` : styles.nav}>
          {NAV_ITEMS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              onClick={closeMenu}
              className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
            >
              {label}
            </NavLink>
          ))}
          <button type="button" className={styles.themeBtn} onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
            {theme === "dark" ? "Light mode" : "Dark mode"}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
