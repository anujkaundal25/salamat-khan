import { ArrowRight, Mail, PenTool, Monitor, Layers } from "lucide-react";
export default function Hero() {
  const items = [[PenTool, "Branding"], [Monitor, "UI/UX Design"], [Layers, "Print & Digital"]];
  return (
    <section id="home" className="relative overflow-hidden pt-28">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-6 pb-16 lg:grid-cols-2">
        <div className="relative z-10">
          <span className="pill">👋 Hello, I’m</span>
          <h1 className="mt-6 text-5xl font-extrabold leading-tight md:text-7xl">Salamat <span className="text-brand">Khan</span></h1>
          <p className="text-3xl font-light md:text-5xl">Graphic Designer</p>
          <svg viewBox="0 0 330 20" className="h-4 w-72 text-brand"><path d="M4 14C90 4 220 4 326 10M40 18C120 8 220 8 290 14" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" /></svg>
          <p className="mt-6 max-w-md text-xl text-muted">I create visually compelling designs that help brands communicate, connect, and grow.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#portfolio" className="btn btn-fill">View My Work <ArrowRight size={18} /></a>
            <a href="#contact" className="btn btn-line"><Mail size={18} /> Get in Touch</a>
          </div>
          <div className="mt-10 flex gap-10">{items.map(([I, t]) => (<div key={t} className="text-center text-sm"><span className="mx-auto mb-2 grid h-12 w-12 place-items-center rounded-xl bg-white/70 text-brand"><I /></span>{t}</div>))}</div>
        </div>
        <div className="overflow-hidden rounded-[3rem] shadow-[0_20px_60px_rgba(143,69,19,0.18)]"><img src="/img/hero.jpg" alt="Designer desk with SK logo" className="h-full w-full object-cover" /></div>
      </div>
    </section>
  );
}
