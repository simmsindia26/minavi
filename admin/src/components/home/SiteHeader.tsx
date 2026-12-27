"use client";

import { useState } from "react";
import { ArrowRight, Menu, X, ChevronDown } from "./Icons";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About AHC", href: "#why-ahc" },
  { label: "Our Doctor", href: "#doctor" },
  { label: "Health Concerns", href: "#concerns" },
  { label: "Online Consultation", href: "#online-consultation" },
];

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label="Advance Homeopathy Care home">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-teal-800 text-white">
            <span className="font-serif text-2xl">A</span>
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-extrabold tracking-[0.12em] text-slate-900">ADVANCE</span>
            <span className="block text-[10px] font-semibold tracking-[0.2em] text-teal-700">HOMEOPATHY CARE</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="text-sm font-medium text-slate-600 transition hover:text-teal-800">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href="/online-consultation" className="rounded-full px-4 py-2.5 text-sm font-semibold text-teal-800 hover:bg-teal-50">
            Consult Online
          </a>
          <a href="/book-appointment" className="inline-flex items-center gap-2 rounded-full bg-teal-800 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-900/10 transition hover:-translate-y-0.5 hover:bg-teal-900">
            Book a Consultation <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <button className="rounded-xl p-2 text-slate-800 lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-teal-50">
                {item.label}
              </a>
            ))}
          </nav>
          <a href="/book-appointment" className="mt-3 flex items-center justify-center gap-2 rounded-full bg-teal-800 px-5 py-3 text-sm font-semibold text-white">
            Book a Consultation <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
