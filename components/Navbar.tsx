// components/Navbar.tsx
"use client";

import { useState } from "react";
import Link from "next/link";

const navLinks = [
  { label: "Beranda", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "What We Bring", href: "#bring" },
  { label: "Product", href: "#products" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute inset-x-0 top-0 z-30 px-4 pt-6 sm:px-8">
      <div className="relative rounded-md bg-white px-6 py-5 shadow-[0_2px_8px_rgba(0,0,0,0.25)] sm:px-10">
        <div className="flex items-center justify-between">
          <Link href="#home" className="leading-none">
            <span className="block text-3xl font-black italic tracking-tighter">
              <span className="text-[#d40000]">S</span>
              <span className="text-[#0000e6]">B</span>
              <span className="text-[#d40000]">U</span>
            </span>
            <span className="mt-1 block text-[9px] font-semibold text-[#d40000]">
              Suksessindo Buana Utama
            </span>
          </Link>

          <nav className="hidden items-center gap-12 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-lg text-slate-800 transition hover:text-[#d40000]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
            className="flex h-10 w-10 items-center justify-center bg-[#d40000] text-white md:hidden"
          >
            {open ? (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {open && (
          <nav className="mt-4 flex flex-col border-t border-slate-200 pt-2 md:hidden">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="border-b border-slate-100 py-3 text-base text-slate-800 hover:text-[#d40000]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}