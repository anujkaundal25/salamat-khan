import { ChevronRight, Mail, Phone, MapPin, Heart } from "lucide-react";
const socials = ["Bē", "Ig", "in", "Dr"];
const quick = [["Home", "#home"], ["About Me", "#about"], ["Projects", "#portfolio"], ["Services", "#services"], ["Contact", "#contact"]];
const svc = ["Branding & Identity", "Social Media Design", "Print Design", "Packaging Design", "UI/UX Design", "Motion Graphics"];
const List = ({ title, children }) => (<div><h4 className="mb-5 text-xl font-bold">{title}</h4><ul className="space-y-3 text-cream/90">{children}</ul></div>);
export default function Footer() {
  return (
    <footer className="relative mt-10 bg-[#3a1d0e] text-cream">
      <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 -top-[79px] h-20 w-full text-[#3a1d0e]"><path fill="currentColor" d="M0 80V40C240 0 420 70 720 40S1200 0 1440 30V80Z" /></svg>
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div><p className="text-3xl font-extrabold">SK <span className="text-cream/40">|</span> Salamat Khan</p><p className="italic text-cream/80">Graphic Designer</p><p className="mt-5 max-w-xs text-lg">Creative design solutions that help brands stand out and connect with the right audience.</p>
          <div className="mt-6 flex gap-3">{socials.map((s) => (<a key={s} href="#" className="grid h-11 w-11 place-items-center rounded-lg border border-cream/50 font-bold transition hover:bg-brand">{s}</a>))}</div></div>
        <List title="Quick Links">{quick.map(([l, h]) => (<li key={l}><a href={h} className="flex items-center gap-2 hover:text-white"><ChevronRight size={16} className="text-brand" />{l}</a></li>))}</List>
        <List title="Services">{svc.map((s) => (<li key={s} className="flex items-center gap-2"><ChevronRight size={16} className="text-brand" />{s}</li>))}</List>
        <List title="Get in Touch"><li className="flex gap-3"><Mail size={18} />salamatkhan@gmail.com</li><li className="flex gap-3"><Phone size={18} />+91 9999103768 | +91 9412057162</li><li className="flex gap-3"><MapPin size={18} />India</li></List>
      </div>
      <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 border-t border-brand/60 px-6 py-6 text-cream/90">
        <p>© 2026 <b>Salamat Khan</b>. All Rights Reserved.</p><p className="flex items-center gap-1">Designed with <Heart size={16} className="fill-sand text-sand" /> by Salamat Khan</p>
      </div>
    </footer>
  );
}
