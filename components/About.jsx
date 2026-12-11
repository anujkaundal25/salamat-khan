import { Download, Send, Spline, Target, Layers } from "lucide-react";
import Reveal from "./Reveal";
export default function About() {
  const f = [[Spline, "Creative Designs"], [Target, "Brand Focused"], [Layers, "Detail Oriented"]];
  return (
    <section id="about" className="relative overflow-hidden py-20">
      <div className="blob -right-24 -top-24 h-72 w-72" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2">
        <Reveal><div className="overflow-hidden rounded-[3rem]"><img src="/img/portrait.jpg" alt="Salamat Khan" className="w-full object-cover transition duration-700 hover:scale-105" /></div></Reveal>
        <Reveal delay={150}>
          <span className="pill">About Me</span>
          <h2 className="mt-5 text-4xl font-extrabold md:text-6xl">I’m <span className="text-brand">Salamat Khan</span></h2>
          <p className="text-3xl font-light md:text-4xl">Graphic Designer</p>
          <p className="mt-6 max-w-xl text-lg text-muted">A passionate Graphic Designer with a creative mind and an eye for detail. I specialize in crafting visually compelling designs that help brands tell their story, connect with their audience, and grow.</p>
          <div className="mt-8 grid max-w-lg grid-cols-3 divide-x divide-brand/20">{f.map(([I, t]) => (<div key={t} className="px-3 text-center font-semibold"><I className="mx-auto mb-2 text-brand" size={40} />{t}</div>))}</div>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="/cv.pdf" className="btn btn-fill"><Download size={18} /> Download CV</a>
            <a href="#contact" className="btn btn-line"><Send size={18} /> Let’s Work Together</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
