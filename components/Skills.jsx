import { PenTool, Layers, MonitorSmartphone, Package, Monitor } from "lucide-react";
import Heading from "./Heading";
import Reveal from "./Reveal";
const skills = [[PenTool, "Graphic Design", 95], [Layers, "Branding & Identity", 90], [MonitorSmartphone, "Social Media Design", 88], [Package, "Print & Packaging Design", 85]];
const tools = [["Ps", "Photoshop", "#001E36", "#31A8FF"], ["Ai", "Illustrator", "#330000", "#FF9A00"], ["Id", "InDesign", "#49021F", "#FF3366"], ["Ae", "After Effects", "#00005B", "#9999FF"], ["Xd", "XD", "#470137", "#FF61F6"], ["Fg", "Figma", "#1E1E1E", "#F24E1E"]];
export default function Skills() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2">
        <Reveal>
          <Heading center={false} tag="Skills & Tools" a="Skills &" b="Tools" text="A blend of creative skills and industry-leading tools that help me turn ideas into impactful visuals." />
          <img src="/img/laptop.jpg" alt="Laptop with SK logo" className="mt-8 w-full rounded-[2.5rem] object-cover" />
        </Reveal>
        <Reveal delay={150}>
          <h3 className="mb-4 flex items-center gap-3 text-2xl font-bold"><Layers className="text-brand" /> My Skills</h3>
          <div className="card space-y-5 p-6">
            {skills.map(([I, n, v]) => (
              <div key={n} className="flex items-center gap-4"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-sand text-brand"><I /></span>
                <div className="flex-1"><div className="flex justify-between font-medium"><span>{n}</span><span>{v}%</span></div><div className="mt-2 h-2.5 rounded-full bg-brand/15"><div className="h-full rounded-full bg-brand" style={{ width: `${v}%` }} /></div></div></div>
            ))}
          </div>
          <h3 className="mb-4 mt-8 flex items-center gap-3 text-2xl font-bold"><Monitor className="text-brand" /> Tools I Use</h3>
          <div className="card grid grid-cols-3 gap-4 p-6 sm:grid-cols-6">
            {tools.map(([s, n, bg, c]) => (<div key={n} className="text-center text-sm"><div className="mx-auto mb-2 grid h-14 w-14 place-items-center rounded-xl text-2xl font-extrabold transition hover:-translate-y-1" style={{ background: bg, color: c, border: `2px solid ${c}` }}>{s}</div>{n}</div>))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
