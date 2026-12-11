import { ArrowRight, ArrowUpRight, PenTool, Megaphone, Printer, Package, Monitor, PlayCircle, Layers } from "lucide-react";
import Heading from "./Heading";
import Reveal from "./Reveal";
const services = [
  ["s1", PenTool, "Branding & Identity Design", "Logos, brand identity, and visual systems that make your brand memorable."],
  ["s2", Megaphone, "Social Media Design", "Scroll-stopping designs for posts, stories, ads, and campaigns."],
  ["s3", Printer, "Print Design", "Brochures, flyers, posters, and marketing materials that stand out."],
  ["s4", Package, "Packaging Design", "Creative and functional packaging that adds value to your product."],
  ["s5", Monitor, "UI/UX Design", "Clean, modern, and user-friendly interfaces for web and mobile."],
  ["s6", PlayCircle, "Motion Graphics", "Engaging animations and visuals to bring your ideas to life."],
];
export default function Services() {
  return (
    <section id="services" className="relative py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Heading tag="My Services" a="Services I" b="Offer" text="Creative design solutions to help your brand look great, communicate clearly, and grow faster." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map(([img, I, t, d], i) => (
            <Reveal key={t} delay={(i % 3) * 100}>
              <div className="group card flex h-full gap-4 p-3 transition duration-300 hover:-translate-y-1">
                <div className="w-2/5 shrink-0 overflow-hidden rounded-2xl"><img src={`/img/${img}.jpg`} alt={t} className="h-full w-full object-cover transition duration-700 group-hover:scale-110" /></div>
                <div className="flex-1 py-2 pr-2"><div className="flex items-start justify-between"><I className="text-brand" size={34} /><span className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white"><ArrowUpRight size={16} /></span></div>
                  <h3 className="mt-2 text-xl font-bold leading-tight">{t}</h3><p className="mt-2 text-muted">{d}</p></div>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center"><a href="#contact" className="btn btn-fill">Let’s Work Together <ArrowRight size={18} /></a></div>
      </div>
    </section>
  );
}
