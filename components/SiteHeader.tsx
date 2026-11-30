"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, Search, UserRound, X } from "lucide-react";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="logo">
          <span className="logo-mark">D</span>

          <span className="logo-text">
            <strong>DALMA</strong>
            <small>DAILY MARGIN</small>
          </span>
        </Link>

        <nav className="desktop-nav">
          <Link href="/">Markets</Link>
          <Link href="/forex">Forex</Link>
          <Link href="/gold">Gold</Link>
          <Link href="/crypto">Crypto</Link>
          <Link href="/stocks">Stocks</Link>
          <Link href="/indices">Indices</Link>
          <Link href="/education">Education</Link>
        </nav>

        <div className="header-actions">
          <button type="button" aria-label="Search">
            <Search size={19} />
          </button>

          <button type="button" aria-label="Account">
            <UserRound size={19} />
          </button>

          <button
            type="button"
            className="mobile-menu"
            aria-label="Menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="mobile-nav">
          <Link href="/" onClick={() => setOpen(false)}>
            Markets
          </Link>
          <Link href="/forex" onClick={() => setOpen(false)}>
            Forex
          </Link>
          <Link href="/gold" onClick={() => setOpen(false)}>
            Gold
          </Link>
          <Link href="/crypto" onClick={() => setOpen(false)}>
            Crypto
          </Link>
          <Link href="/stocks" onClick={() => setOpen(false)}>
            Stocks
          </Link>
          <Link href="/indices" onClick={() => setOpen(false)}>
            Indices
          </Link>
          <Link href="/education" onClick={() => setOpen(false)}>
            Education
          </Link>
        </div>
      )}
    </header>
  );
}
