"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Markets", href: "/markets" },
  { label: "News", href: "/news" },
  { label: "Analysis", href: "/analysis" },
  { label: "Education", href: "/education" },
];

const marketItems = [
  { label: "Forex", href: "/markets/forex" },
  { label: "Gold", href: "/markets/gold" },
  { label: "Crypto", href: "/markets/crypto" },
  { label: "Stocks", href: "/markets/stocks" },
  { label: "Indices", href: "/markets/indices" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#06070b]/95 backdrop-blur-xl">
      <div className="mx-auto flex h-[68px] w-full max-w-[1440px] items-center px-4 sm:px-6 lg:px-8">

        {/* LOGO */}
        <Link
          href="/"
          className="mr-6 flex shrink-0 items-center gap-3"
          onClick={() => setMenuOpen(false)}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-400 to-purple-700 text-lg font-black text-white shadow-lg shadow-purple-900/20">
            D
          </div>

          <div className="hidden sm:block leading-none">
            <div className="text-[18px] font-bold tracking-[0.12em] text-white">
              DALMA
            </div>
            <div className="mt-1 text-[8px] font-medium tracking-[0.3em] text-white/45">
              DAILY MARGIN
            </div>
          </div>
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden h-full items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex h-10 items-center rounded-md px-4 text-[13px] font-medium text-white/65 transition hover:bg-white/[0.05] hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* DESKTOP MARKET LINKS */}
        <div className="ml-auto hidden items-center gap-5 lg:flex">
          {marketItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[11px] font-medium tracking-wide text-white/40 transition hover:text-violet-300"
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* SEARCH */}
        <Link
          href="/search"
          aria-label="Search"
          className="ml-4 hidden h-10 w-10 items-center justify-center rounded-md text-white/55 transition hover:bg-white/[0.06] hover:text-white sm:flex"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
        </Link>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
          className="ml-auto flex h-11 w-11 items-center justify-center rounded-md border border-white/10 text-white/75 transition hover:bg-white/[0.06] md:hidden"
        >
          {menuOpen ? (
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          ) : (
            <svg
              width="21"
              height="21"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#080a10] md:hidden">
          <nav className="mx-auto max-w-[1440px] px-4 py-3 sm:px-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center border-b border-white/[0.06] text-sm font-medium text-white/75 transition hover:text-white"
              >
                {item.label}
              </Link>
            ))}

            <div className="grid grid-cols-2 gap-2 pt-3">
              {marketItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-md border border-white/[0.07] px-3 py-3 text-xs text-white/55 transition hover:border-violet-500/30 hover:text-violet-300"
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <Link
              href="/search"
              onClick={() => setMenuOpen(false)}
              className="mt-3 flex min-h-[48px] items-center text-sm text-white/60"
            >
              Search
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
