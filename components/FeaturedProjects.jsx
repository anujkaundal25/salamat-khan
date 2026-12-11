"use client";
import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Heading from "./Heading";
import Reveal from "./Reveal";
const projects = [
  { img: "p1", cat: "Branding", t: "Brewora – Brand Identity", d: "Logo, Packaging & Brand Collateral" },
  { img: "p2", cat: "Social Media", t: "Foodie Hut – Social Media Campaign", d: "Post Design, Visuals & Campaign Assets" },
  { img: "p3", cat: "Packaging", t: "Natura – Packaging Design", d: "Box Design, Label & Visual Identity" },
];
const tabs = ["All Projects", "Branding", "Social Media", "Print Design", "Packaging"];
export default function FeaturedProjects() {
  const [tab, setTab] = useState("All Projects");
  const list = projects.filter((p) => tab === "All Projects" || p.cat === tab);
  return (
    <section id="portfolio" className="relative py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Heading tag="My Work" a="Featured" b="Projects" text="A selection of my recent graphic design works that showcase creativity, strategy, and visual storytelling." />
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {tabs.map((t) => (<button key={t} onClick={() => setTab(t)} className={`rounded-full border border-brand/60 px-6 py-2.5 font-semibold transition ${tab === t ? "bg-brand text-white" : "hover:bg-brand/10"}`}>{t}</button>))}
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {list.map((p, i) => (
            <Reveal key={p.t} delay={i * 100}>
              <article className="group card overflow-hidden">
                <div className="relative overflow-hidden"><img src={`/img/${p.img}.jpg`} alt={p.t} className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-110" /><span className="absolute left-4 top-4 rounded-full bg-sand px-4 py-1 text-sm font-semibold">{p.cat}</span></div>
                <div className="flex items-center justify-between p-5"><div><h3 className="font-bold">{p.t}</h3><p className="text-sm text-muted">{p.d}</p></div><span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white transition group-hover:rotate-45"><ArrowUpRight size={18} /></span></div>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center"><a href="#contact" className="btn btn-fill">View All Projects <ArrowRight size={18} /></a></div>
      </div>
    </section>
  );
}
