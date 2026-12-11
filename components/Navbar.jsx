"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
const links = [["Home", "#home"], ["About", "#about"], ["Portfolio", "#portfolio"], ["Services", "#services"], ["Contact", "#contact"]];
export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-cream/85 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="text-2xl font-extrabold"><span className="text-brand">SK</span> <span className="mx-1 text-brand/40">|</span>Salamat <span className="text-brand">Khan</span></a>
        <ul className="hidden gap-9 md:flex">
          {links.map(([l, h]) => (<li key={l}><a href={h} className="group relative py-2 font-medium">{l}<span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-brand transition group-hover:scale-x-100" /></a></li>))}
        </ul>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <ul className="space-y-1 bg-cream px-6 pb-5 md:hidden">{links.map(([l, h]) => (<li key={l}><a href={h} onClick={() => setOpen(false)} className="block py-2 font-medium">{l}</a></li>))}</ul>}
    </header>
  );
}
