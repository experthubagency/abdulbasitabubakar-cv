"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { href: "/work", label: "Selected work" },
  { href: "/packages", label: "Packages" },
  { href: "/references", label: "References" },
  { href: "/about", label: "About" },
];

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="shell nav-inner">
        <Link className="wordmark" href="/" aria-label="Abdulbasit Abubakar home">
          <span className="wordmark-mark">AA</span>
          <span>Abdulbasit Abubakar</span>
        </Link>
        <button
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
        <nav className={`nav-links${open ? " is-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => (
            <Link href={link.href} key={link.href} onClick={() => setOpen(false)}>
              {link.label}
            </Link>
          ))}
          <a
            className="nav-contact"
            href="/contact"
            onClick={() => setOpen(false)}
          >
            Start a conversation <ArrowUpRight size={14} />
          </a>
        </nav>
      </div>
    </header>
  );
}
