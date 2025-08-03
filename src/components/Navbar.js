import React from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <Link className={styles.navlink} to="/">Login</Link>
      <Link className={styles.navlink} to="/dashboard">Dashboard</Link>
      <Link className={styles.navlink} to="/leaderboard">Leaderboard</Link>
    </nav>
  );
}

export default Navbar;
