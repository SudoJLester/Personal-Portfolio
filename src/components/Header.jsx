import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";
import styles from "./Header.module.css";

function Header() {
  const { state, dispatch } = useContext(ThemeContext);

  return (
    <header className={styles.navbar}>
      <div className={styles.brand}>John Lester Jimeno | APC</div>
      <nav className={styles.navLinks}>
        <Link to="/" className={styles.link}>Projects</Link>
        <Link to="/contact" className={styles.link}>Contact</Link>
        <button
          className={styles.themeBtn}
          onClick={() => dispatch({ type: "TOGGLE_THEME" })}
        >
          {state.darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </nav>
    </header>
  );
}

export default Header;