import { Lightbulb, ClipboardCheck, PencilRuler, MonitorCheck, Rocket, Settings } from "lucide-react";
import Heading from "./Heading";
import Reveal from "./Reveal";
const steps = [
  [Lightbulb, "Discover", "Understand your goals, brand, and project requirements."],
  [ClipboardCheck, "Plan", "Research, brainstorm, and define the right creative direction."],
  [PencilRuler, "Design", "Bring ideas to life with creative and purposeful design."],
  [MonitorCheck, "Review", "Refine the design with your feedback to ensure it’s perfect."],
  [Rocket, "Deliver", "Provide the final, ready-to-use design on time."],
];
export default function CreativeProcess() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Heading tag={<><Settings size={16} className="mr-2 inline text-brand" />Creative Process</>} a="My Creative" b="Process" text="A simple and effective workflow that turns ideas into meaningful and impactful designs." />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([I, t, d], i) => (
            <Reveal key={t} delay={i * 120}>
              <div className="card relative h-full rounded-[2.5rem] px-5 pb-8 pt-10 text-center transition duration-300 hover:-translate-y-1">
                <span className="absolute -left-2 -top-3 grid h-11 w-11 place-items-center rounded-full bg-brand font-bold text-white">0{i + 1}</span>
                <span className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-sand text-brand"><I size={46} strokeWidth={1.6} /></span>
                <h3 className="mt-4 text-2xl font-bold">{t}</h3><p className="mt-2 text-muted">{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
