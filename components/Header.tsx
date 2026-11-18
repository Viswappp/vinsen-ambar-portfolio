"use client";

import { ThemeToggle } from "./ThemeToggle";
import { useState } from "react";
import { ArrowUpRight } from "./Decorations";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export function Header({ home = true }: { home?: boolean }) {
  const [open, setOpen] = useState(false);
  const target = (hash: string) => (home ? hash : `/${hash}`);

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="wordmark" href={target("#home")} aria-label="Vinsen Ambar homepage" onClick={() => setOpen(false)}>
          Vinsen Ambar
        </a>
        <nav id="mobile-navigation" className={open ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={target(item.href)} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
          <a className="mobile-contact" href={target("#contact")} onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight /></a>
        </nav>
        <a href={target("#contact")} className="nav-contact">Contact me <ArrowUpRight /></a>
        <ThemeToggle />
        <button type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-navigation" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
          <span /><span />
        </button>
      </div>
    </header>
  );
}
