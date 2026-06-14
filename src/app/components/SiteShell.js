"use client";

import { useState, useEffect, useRef } from "react";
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

  const navRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        navRef.current &&
        !navRef.current.contains(event.target) &&
        toggleRef.current &&
        !toggleRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      {menuOpen && (
        <div
          className="nav-overlay active"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <header className={`site-header ${menuOpen ? "nav-open" : ""}`}>
        <Link
          href="/"
          className="site-logo"
          onClick={() => setMenuOpen(false)}
        >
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
          ref={toggleRef}
          type="button"
          className={`nav-toggle ${menuOpen ? "open" : ""}`}
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
        </button>

        <nav
          ref={navRef}
          className={`site-nav ${menuOpen ? "open" : ""}`}
        >
          {/* <button
            type="button"
            className="nav-close"
            aria-label="Close navigation"
            onClick={() => setMenuOpen(false)}
          >
            ✕
          </button> */}

          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <Link
          href="/contact-us/"
          className="btn-primary nav-cta"
          onClick={() => setMenuOpen(false)}
        >
          Get Started
        </Link>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="content-wrapper">
        <div className="footer-grid">
          <div className="footer-column">
            <h3>DigitalWorldByMehak</h3>
            <p>Your partner for digital growth & creativity.</p>
          </div>

          <div className="footer-column">
            <h3>Services</h3>
            <ul>
              <li>
                <Link href="/services/">Marketing</Link>
              </li>
              <li>
                <Link href="/services/">Designing</Link>
              </li>
              <li>
                <Link href="/services/">Digital Gifts</Link>
              </li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-column">
            <h3>Contact</h3>
            <p>Email: mehaksaini1343@gmail.com</p>
            <p>Phone: +91 8950572345</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>Copyright 2026 DigitalWorldByMehak | All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
}
