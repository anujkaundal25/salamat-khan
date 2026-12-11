"use client";
import { useState } from "react";
import { Mail, Phone, MapPin, Send, User, Tag, Pencil, MessageSquare } from "lucide-react";
import Heading from "./Heading";
import Reveal from "./Reveal";
export const socials = ["Bē", "Ig", "in", "Dr"];
export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:salamatkhan@gmail.com?subject=${encodeURIComponent(f.subject || "Project enquiry")}&body=${encodeURIComponent(`${f.message}\n\n— ${f.name} (${f.email})`)}`;
    setSent(true);
  };
  const info = [[Mail, "Email", "salamatkhan@gmail.com"], [Phone, "Phone", "+91 9999103768 | +91 9412057162"], [MapPin, "Location", "India"]];
  const field = "w-full rounded-full border border-brand/25 bg-paper/60 py-3.5 pl-12 pr-4 outline-none transition focus:border-brand";
  return (
    <section id="contact" className="relative overflow-hidden py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2">
        <Reveal>
          <Heading center={false} tag="Contact Me" a="Let’s Work" b="Together" text="Have a project in mind? I’d love to hear about it. Let’s create something amazing together!" />
          <div className="mt-8 space-y-5">{info.map(([I, l, v]) => (<div key={l} className="flex items-center gap-4"><span className="grid h-14 w-14 place-items-center rounded-xl bg-brand/80 text-white"><I /></span><div><p className="font-bold">{l}</p><p className="text-muted">{v}</p></div></div>))}</div>
          <p className="mb-3 mt-8 font-bold">Follow Me</p>
          <div className="flex gap-3">{socials.map((s) => (<a key={s} href="#" className="grid h-12 w-12 place-items-center rounded-xl bg-brand font-extrabold text-white transition hover:-translate-y-1 hover:bg-deep">{s}</a>))}</div>
          <img src="/img/desk.jpg" alt="Desk with laptop" className="mt-8 hidden w-full rounded-[2.5rem] object-cover lg:block" />
        </Reveal>
        <Reveal delay={150}>
          <form onSubmit={submit} className="card space-y-4 p-8">
            <h3 className="flex items-center gap-3 text-3xl font-bold"><MessageSquare className="text-brand" /> Send Me a Message</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="relative block"><User className="absolute left-4 top-3.5 text-brand" size={20} /><input required placeholder="Your Name" value={f.name} onChange={set("name")} className={field} /></label>
              <label className="relative block"><Mail className="absolute left-4 top-3.5 text-brand" size={20} /><input required type="email" placeholder="Your Email" value={f.email} onChange={set("email")} className={field} /></label>
            </div>
            <label className="relative block"><Tag className="absolute left-4 top-3.5 text-brand" size={20} /><input placeholder="Subject" value={f.subject} onChange={set("subject")} className={field} /></label>
            <label className="relative block"><Pencil className="absolute left-4 top-4 text-brand" size={20} /><textarea required rows={6} placeholder="Your Message" value={f.message} onChange={set("message")} className={`${field} rounded-3xl`} /></label>
            <div className="text-center"><button className="btn btn-fill px-12"><Send size={18} /> Send Message</button>{sent && <p className="mt-3 text-sm text-muted">Opening your email app… thank you!</p>}</div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
