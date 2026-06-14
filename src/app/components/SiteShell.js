"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about-us/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/contact-us/", label: "Contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={`site-header ${menuOpen ? "nav-open" : ""}`}>
     <Link href="/" className="site-logo" onClick={() => setMenuOpen(false)}>
<Image
  src="/logo1.png"
  alt="DigitalWorldByMehak Logo"
  className="logo-header"
  width={60}
  height={60}
  priority
/>
  <span>DigitalWorldByMehak</span>
</Link>


      <button
        type="button"
        className={`nav-toggle ${menuOpen ? "open" : ""}`}
        aria-expanded={menuOpen}
        aria-label="Toggle navigation"
        onClick={() => setMenuOpen((current) => !current)}
      >
        <span />
      </button>

      <nav className={`site-nav ${menuOpen ? "open" : ""}`}>
        {/* <button
          type="button"
          className="nav-close"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        >
          X
        </button> */}
        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Link href="/contact-us/" className="btn-primary nav-cta">
        Get Started
      </Link>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="content-wrapper footer-grid">
        <div className="footer-column">
          <h3>DigitalWorldByMehak</h3>
          <p>Your partner for digital growth & creativity.</p>
        </div>
        <div className="footer-column">
          <h3>Services</h3>
          <ul>
            <li>
              <a href="#">Marketing</a>
            </li>
            <li>
              <a href="#">Designing</a>
            </li>
            <li>
              <a href="#">Digital Gifts</a>
            </li>
          </ul>
        </div>
        <div className="footer-column">
          <h3>Quick Links</h3>
          <ul>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/about-us/">About</Link>
            </li>
            <li>
              <Link href="/services/">Services</Link>
            </li>
            <li>
              <Link href="/contact-us/">Contact</Link>
            </li>
          </ul>
        </div>
        <div className="footer-column">
          <h3>Contact</h3>
          <p>Email: sainimehak073@gmail.com</p>
          <p>Phone: +91 8950572345</p>
        </div>
      </div>
      <div className="footer-bottom">©️ 2026 DigitalWorldByMehak | All Rights Reserved</div>
    </footer>
  );
}
