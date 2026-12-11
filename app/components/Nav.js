"use client";

import { useEffect, useRef, useState } from "react";
import { nav, site } from "../data";
import ResumeLink from "./ResumeLink";

export default function Nav() {
  const [small, setSmall] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const dotsRef = useRef(null);

  useEffect(() => {
    const check = () => setSmall(window.scrollY > 80);
    check();
    window.addEventListener("scroll", check, { passive: true });
    // any click outside the menu button closes the menu (menu links included)
    const close = (e) => {
      if (!dotsRef.current?.contains(e.target)) setMenuOpen(false);
    };
    const onKey = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("click", close);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", check);
      document.removeEventListener("click", close);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <nav id="nav" className={small ? "sm" : undefined}>
      <div className="navpill pill">
        <img className="ava" src={site.avatar} alt={site.name} width="120" height="120" />
        <a className="who" href="/#top">
          <b>{site.name}</b>
          <small>{site.role}</small>
        </a>
        <div className="nlinks">
          {nav.links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
        <ResumeLink className="ncv">
          <span>Resume</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </ResumeLink>
        <button
          className="dots"
          ref={dotsRef}
          aria-expanded={menuOpen}
          aria-label="Open menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <svg width="22" height="8" viewBox="0 0 22 8">
            <circle cx="4" cy="4" r="3" fill="currentColor" />
            <circle cx="11" cy="4" r="3" fill="currentColor" opacity=".55" />
            <circle cx="18" cy="4" r="3" fill="currentColor" opacity=".55" />
          </svg>
        </button>
        <div className={`menu${menuOpen ? " open" : ""}`}>
          {nav.menu.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
}
