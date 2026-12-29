
"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        Malaika<span>.</span>
      </div>

      {/* Navigation Links */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

        <li><a href="#home" onClick={closeMenu}>Home</a></li>

        <li><a href="#about" onClick={closeMenu}>About</a></li>

        <li><a href="#skills" onClick={closeMenu}>Skills</a></li>

        <li><a href="#experience" onClick={closeMenu}>Experience</a></li>

        <li><a href="#projects" onClick={closeMenu}>Projects</a></li>

        <li><a href="#contact" onClick={closeMenu}>Contact</a></li>

      </ul>

      {/* Let's Talk Button */}
      <a href="#contact" className="nav-button">
        Let's Talk
      </a>

      {/* Hamburger Menu */}
      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
      >
        {menuOpen ? "✕" : "☰"}
      </button>

    </nav>
  );
}