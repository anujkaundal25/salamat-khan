"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X, Instagram, Linkedin, Facebook, Phone, BookOpen } from "lucide-react";
import Heading from "./Heading";

/* ---------- Dummy content: replace images / companies with real work later ---------- */
const IMGS = ["p1", "p2", "p3", "s1", "s2", "s3", "s4", "s5", "s6", "desk", "laptop", "hero", "portrait"];
const PAGES = [
  {
    title: "Social Media Posts",
    items: [
      ["Brewora Café", "Weekend Offer Post"],
      ["Foodie Hut", "New Menu Launch"],
      ["Natura Organics", "Product Spotlight"],
      ["Urban Threads", "Festive Sale Creative"],
      ["Spice Route", "Instagram Carousel"],
      ["Bloom Florist", "Valentine's Campaign"],
    ],
  },
  {
    title: "Branding & Identity",
    items: [
      ["Nova Studio", "Logo & Brand Mark"],
      ["SwiftPay", "App Launch Visual"],
      ["Lumina Interiors", "Brand Guidelines"],
      ["Aurora Events", "Event Identity"],
      ["Peak Fitness", "Gym Opening Post"],
      ["Travel Xpress", "Holiday Package Ad"],
    ],
  },
  {
    title: "Print & Packaging",
    items: [
      ["Spicy Bites", "Menu Card Design"],
      ["Brewora Café", "Coffee Bag Packaging"],
      ["Green Leaf Tea", "Box Packaging"],
      ["Royal Banquets", "Wedding Flyer"],
      ["TechNest", "Conference Standee"],
      ["Mountain Homes", "Real Estate Brochure"],
    ],
  },
];
let n = 0;
const PAGE_DATA = PAGES.map((p) => ({
  ...p,
  items: p.items.map(([company, title]) => ({ company, title, src: `/img/${IMGS[n++ % IMGS.length]}.jpg`, idx: n - 1 })),
}));
const ALL = PAGE_DATA.flatMap((p) => p.items);

/* ---------- Dummy logos ---------- */
const Emblem = () => (
  <svg viewBox="0 0 100 100" className="h-full w-full">
    {Array.from({ length: 16 }).map((_, i) => (
      <line key={i} x1="50" y1="4" x2="50" y2="16" stroke="#d62828" strokeWidth="2.4" strokeLinecap="round" transform={`rotate(${i * 22.5} 50 50)`} />
    ))}
    <circle cx="50" cy="50" r="33" fill="#fff" stroke="#d62828" strokeWidth="1.5" />
    <circle cx="50" cy="50" r="25" fill="#f5b700" />
    <text x="50" y="58" textAnchor="middle" fontSize="22" fontWeight="900" fill="#1b2a4a" fontFamily="Georgia,serif">SK</text>
  </svg>
);
const Motif = () => (
  <svg viewBox="0 0 100 100" className="h-full w-full">
    <polygon points="20,10 92,10 92,82 78,68 78,24 34,24" fill="#e63946" />
    <polygon points="8,40 36,40 36,68 64,68 64,96 36,96 8,68" fill="#1fa79a" />
    <rect x="36" y="38" width="30" height="30" fill="#1b2a4a" />
  </svg>
);
const CLIENT_LOGOS = [
  <div key="1" className="pb-logo flex-col bg-[#1b2a4a] text-white" style={{ borderRadius: "1cqw" }}><b style={{ fontSize: "2.4cqw", letterSpacing: ".05em" }}>NOVA</b><span style={{ fontSize: "1.1cqw" }}>STUDIO</span></div>,
  <div key="2" className="pb-logo bg-[#2747c9] text-white" style={{ borderRadius: ".8cqw", width: "15cqw" }}><span className="pb-dot bg-white/80" /> <b style={{ fontSize: "2cqw" }}>SwiftPay</b></div>,
  <div key="3" className="pb-logo rounded-full bg-[#173d2c] text-[#d9b45a]" style={{ fontFamily: "Georgia,serif", fontSize: "3cqw" }}>TQ</div>,
  <div key="4" className="pb-logo text-[#222]" style={{ fontSize: "3.2cqw", fontWeight: 700, letterSpacing: "-.02em", width: "13cqw" }}>lumina.</div>,
  <div key="5" className="pb-logo rounded-full border border-[#999] text-[#444]" style={{ fontFamily: "cursive", fontSize: "2.2cqw" }}>Aurora</div>,
  <div key="6" className="pb-logo flex-col bg-[#e0337e] text-[#ffe14d]" style={{ borderRadius: "1.2cqw", width: "12cqw" }}><b style={{ fontSize: "1.9cqw", lineHeight: 1 }}>SPICY</b><b style={{ fontSize: "2.2cqw", lineHeight: 1 }}>BITES</b></div>,
  <div key="7" className="pb-logo rounded-full bg-[#14224a] text-white" style={{ fontSize: "1.5cqw", fontStyle: "italic" }}>Travel<br />Xpress</div>,
];

/* ---------- Cover ---------- */
function Cover() {
  return (
    <div className="pb-cover">
      <span className="pb-sh pb-tr" /><span className="pb-sh pb-tr2" /><span className="pb-line" />
      <span className="pb-sh pb-bl" /><span className="pb-sh pb-bl2" /><span className="pb-sh pb-pale" />
      <div className="pb-frame" />
      <div className="relative z-10 flex h-full flex-col items-center px-[9cqw] pb-[6cqw] pt-[10cqw] text-center">
        <div className="flex items-center gap-[2cqw]">
          <div style={{ width: "13cqw", height: "13cqw" }}><Emblem /></div>
          <div className="text-left font-black leading-none">
            <div className="text-[#d62828]" style={{ fontSize: "5.4cqw" }}>CREATIVE</div>
            <div className="my-[.6cqw] text-[#d62828]" style={{ fontSize: "2.6cqw", letterSpacing: ".04em" }}>—DESIGN PORTFOLIO—</div>
            <div className="text-[#1b2a4a]" style={{ fontSize: "5.4cqw" }}>COLLECTION</div>
          </div>
        </div>
        <div className="mt-[3cqw] font-semibold tracking-[.3em] text-[#333]" style={{ fontSize: "1.7cqw" }}>PRESENTS</div>
        <div className="mt-[2cqw] font-black text-[#f2b705]" style={{ fontSize: "6.4cqw", lineHeight: 1 }}>salamat<span className="text-[#e8a200]">studio</span></div>
        <div className="mt-[3cqw] flex items-center gap-[1cqw]">
          <div style={{ width: "21cqw", height: "21cqw" }}><Motif /></div>
          <div className="text-left font-black leading-[.92]" style={{ letterSpacing: "-.02em" }}>
            <div className="text-[#1b2a4a]" style={{ fontSize: "8.4cqw" }}>SALAMAT</div>
            <div className="text-[#1b2a4a]" style={{ fontSize: "8.4cqw" }}>KHAN</div>
            <div className="text-[#e63946]" style={{ fontSize: "8.4cqw" }}>PROJECTS</div>
          </div>
        </div>
        <div className="mt-[3cqw] font-semibold tracking-[.25em] text-[#333]" style={{ fontSize: "1.6cqw" }}>POWERED BY</div>
        <div className="mt-[1.6cqw] flex items-center gap-[2.5cqw]">
          <div className="relative bg-[#e63946] px-[2cqw] py-[1cqw] text-left font-bold leading-none text-white" style={{ fontSize: "2.2cqw", borderRadius: ".6cqw" }}>
            Pixel<br />Buzz<span className="absolute -bottom-[1.2cqw] left-[1.5cqw] border-[.8cqw] border-transparent border-l-[#e63946] border-t-[#e63946]" />
          </div>
          <span className="h-[7cqw] w-px bg-[#bbb]" />
          <div className="text-left leading-none text-[#3e4b6b]" style={{ fontFamily: "Georgia,serif" }}>
            <div style={{ fontSize: "3.6cqw" }}>Grandview</div>
            <div style={{ fontSize: "1.1cqw", letterSpacing: ".15em" }}>BY HORIZON</div>
          </div>
        </div>
        <div className="mt-auto text-[#1b2a4a]" style={{ fontFamily: "Georgia,serif", fontSize: "2.8cqw", lineHeight: 1.35 }}>
          <div>Graphic Design Portfolio | 2026</div>
          <div>Branding · Social Media · Print</div>
        </div>
        <div className="mt-[3cqw] font-semibold tracking-[.25em] text-[#333]" style={{ fontSize: "1.4cqw" }}>OUR CLIENTS</div>
        <div className="mt-[1.5cqw] flex items-center justify-center gap-[1.6cqw]">{CLIENT_LOGOS}</div>
        <div className="mt-[3.5cqw] flex flex-wrap items-center justify-center gap-x-[3cqw] text-[#333]" style={{ fontSize: "1.4cqw" }}>
          {[[Instagram, "@salamatkhan"], [Linkedin, "@salamatkhan"], [Facebook, "@salamatkhan"], [Phone, "+91 00000 00000"]].map(([I, t], i) => (
            <span key={i} className="flex items-center gap-[.6cqw]"><I style={{ width: "2cqw", height: "2cqw" }} />{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------- Inside pages ---------- */
function Intro() {
  return (
    <div className="pb-paper flex flex-col px-[9cqw] py-[10cqw] text-[#1b2a4a]">
      <div className="font-semibold tracking-[.3em] text-[#e63946]" style={{ fontSize: "1.8cqw" }}>CONTENTS</div>
      <div className="mt-[2cqw] font-black leading-tight" style={{ fontSize: "7cqw" }}>Selected<br />Work</div>
      <div className="mt-[3cqw] h-[.5cqw] w-[14cqw] bg-[#1fa79a]" />
      <ol className="mt-[6cqw] space-y-[3.5cqw]" style={{ fontSize: "3cqw" }}>
        {PAGE_DATA.map((p, i) => (
          <li key={p.title} className="flex items-baseline gap-[2cqw] border-b border-dashed border-[#ccd] pb-[2cqw]">
            <span className="font-black text-[#e63946]">0{i + 1}</span>
            <span className="font-semibold">{p.title}</span>
            <span className="ml-auto text-[#888]" style={{ fontSize: "2.4cqw" }}>p.{i + 1}</span>
          </li>
        ))}
      </ol>
      <p className="mt-auto text-[#667]" style={{ fontSize: "2.4cqw", lineHeight: 1.5 }}>
        Each page holds six pieces made for real brands. Tap any design to see it full size, along with the company it was made for.
      </p>
    </div>
  );
}

function ImagePage({ page, no, play, onOpen }) {
  return (
    <div className={`pb-paper flex flex-col px-[7cqw] pb-[5cqw] pt-[7cqw] ${play ? "pb-play" : ""}`}>
      <div className="flex items-end justify-between border-b-2 border-[#1b2a4a] pb-[1.5cqw]">
        <div className="font-black text-[#1b2a4a]" style={{ fontSize: "4.2cqw", lineHeight: 1 }}>{page.title}</div>
        <div className="font-semibold tracking-[.2em] text-[#e63946]" style={{ fontSize: "1.6cqw" }}>PAGE 0{no}</div>
      </div>
      <div className="mt-[4cqw] grid flex-1 grid-cols-2 grid-rows-3 gap-[3cqw]">
        {page.items.map((it, i) => {
          const col = i % 2, row = Math.floor(i / 2);
          const style = {
            "--i": i,
            "--dx": `${(0.5 - col) * 103 + ((i * 37) % 17) - 8}%`,
            "--dy": `${(1 - row) * 103 + ((i * 53) % 13) - 6}%`,
            "--r": `${((i * 47) % 30) - 15}deg`,
          };
          return (
            <div key={i} className="pb-slot">
              <div className="pb-move" style={style}>
                <button type="button" onClick={(e) => { e.stopPropagation(); onOpen(it.idx); }} className="pb-pop group" style={style} aria-label={`View ${it.title} for ${it.company}`}>
                  <img src={it.src} alt={`${it.title} – ${it.company}`} className="h-full w-full object-cover transition duration-500 group-hover:scale-110" loading="lazy" />
                  <span className="pb-cap">{it.company}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-[3cqw] text-center text-[#999]" style={{ fontSize: "1.8cqw" }}>— {no} —</div>
    </div>
  );
}

function BackCover() {
  return (
    <div className="pb-cover flex flex-col items-center justify-center text-center">
      <span className="pb-sh pb-tr" /><span className="pb-sh pb-bl" /><div className="pb-frame" />
      <div className="relative z-10 px-[10cqw]">
        <div style={{ width: "18cqw", height: "18cqw" }} className="mx-auto"><Motif /></div>
        <div className="mt-[4cqw] font-black text-[#1b2a4a]" style={{ fontSize: "8cqw", lineHeight: 1 }}>Thank You</div>
        <p className="mt-[3cqw] text-[#555]" style={{ fontSize: "2.8cqw" }}>More pages are on the way.</p>
        <a href="#contact" onClick={(e) => e.stopPropagation()} className="mt-[5cqw] inline-block rounded-full bg-[#e63946] px-[5cqw] py-[2cqw] font-bold text-white" style={{ fontSize: "2.6cqw" }}>Let&apos;s work together</a>
      </div>
    </div>
  );
}

/* ---------- Book ---------- */
const FLIP_MS = 900;

export default function ProjectBook() {
  const [flipped, setFlipped] = useState(0);
  const [turning, setTurning] = useState(-1);
  const [playing, setPlaying] = useState(() => new Set());
  const [box, setBox] = useState(-1);
  const timers = useRef([]);

  const leaves = useMemo(() => [
    { front: () => <Cover />, back: () => <Intro /> },
    { front: (p) => <ImagePage page={PAGE_DATA[0]} no={1} {...p} />, back: (p) => <ImagePage page={PAGE_DATA[1]} no={2} {...p} /> },
    { front: (p) => <ImagePage page={PAGE_DATA[2]} no={3} {...p} />, back: () => <BackCover /> },
  ], []);
  const total = leaves.length;

  const flippedRef = useRef(0);
  const go = useCallback((to) => {
    const cur = flippedRef.current;
    const next = Math.max(0, Math.min(total, to));
    if (next === cur) return;
    flippedRef.current = next;
    setFlipped(next);
    setTurning(next > cur ? cur : next);
    setPlaying(new Set());
    timers.current.forEach(clearTimeout);
    const vis = [];
    if (next > 0) vis.push(`${next - 1}b`);
    if (next < total) vis.push(`${next}f`);
    timers.current = [
      setTimeout(() => setPlaying(new Set(vis)), FLIP_MS * 0.7),
      setTimeout(() => setTurning(-1), FLIP_MS),
    ];
  }, [total]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  // Lightbox keyboard
  useEffect(() => {
    if (box < 0) return;
    const onKey = (e) => {
      if (e.key === "Escape") setBox(-1);
      if (e.key === "ArrowRight") setBox((b) => (b + 1) % ALL.length);
      if (e.key === "ArrowLeft") setBox((b) => (b - 1 + ALL.length) % ALL.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [box]);

  const shift = flipped === 0 ? "-25%" : flipped === total ? "25%" : "0%";
  const cur = box >= 0 ? ALL[box] : null;

  return (
    <section id="project-book" className="relative overflow-hidden py-20">
      <div className="mx-auto max-w-7xl px-6">
        <Heading tag="Portfolio Book" a="Project" b="Book" text="Open the book and flip through my work. Tap any design to see it full size." />

        <div className="pb-stage mt-12">
          <div className="pb-book" style={{ transform: `translateX(${shift})` }}>
            {leaves.map((leaf, i) => {
              const isFlipped = i < flipped;
              const z = turning === i ? total + 2 : isFlipped ? i + 1 : total - i;
              return (
                <div key={i} className="pb-leaf" style={{ zIndex: z, transform: isFlipped ? "rotateY(-180deg)" : "none" }}>
                  <div className={`pb-face pb-front ${i === 0 ? "cursor-pointer" : ""}`} onClick={() => !isFlipped && go(i + 1)}>
                    {leaf.front({ play: playing.has(`${i}f`), onOpen: setBox })}
                  </div>
                  <div className="pb-face pb-back" onClick={() => isFlipped && go(i)}>
                    {leaf.back({ play: playing.has(`${i}b`), onOpen: setBox })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <button onClick={() => go(flipped - 1)} disabled={flipped === 0} className="grid h-12 w-12 place-items-center rounded-full border border-brand/60 transition hover:bg-brand hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-current" aria-label="Previous page"><ChevronLeft /></button>
          {flipped === 0 ? (
            <button onClick={() => go(1)} className="btn btn-fill"><BookOpen size={18} /> Open Book</button>
          ) : (
            <span className="min-w-[140px] text-center font-semibold">{flipped === total ? "The End" : flipped === 1 ? "Contents · Page 1" : `Pages ${flipped * 2 - 2} – ${flipped * 2 - 1}`}</span>
          )}
          <button onClick={() => go(flipped + 1)} disabled={flipped === total} className="grid h-12 w-12 place-items-center rounded-full border border-brand/60 transition hover:bg-brand hover:text-white disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-current" aria-label="Next page"><ChevronRight /></button>
        </div>
      </div>

      {cur && (
        <div className="pb-lightbox fixed inset-0 z-[110] flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm" onClick={() => setBox(-1)} role="dialog" aria-modal="true" aria-label={`${cur.title} for ${cur.company}`}>
          <button className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25" aria-label="Close"><X /></button>
          <button onClick={(e) => { e.stopPropagation(); setBox((box - 1 + ALL.length) % ALL.length); }} className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25" aria-label="Previous image"><ChevronLeft /></button>
          <button onClick={(e) => { e.stopPropagation(); setBox((box + 1) % ALL.length); }} className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 text-white hover:bg-white/25" aria-label="Next image"><ChevronRight /></button>
          <figure key={box} className="pb-lb-in flex max-w-4xl flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <img src={cur.src} alt={`${cur.title} – ${cur.company}`} className="max-h-[72vh] w-auto rounded-2xl object-contain shadow-2xl" />
            <figcaption className="mt-4 text-center text-white">
              <div className="text-sm uppercase tracking-[.25em] text-white/60">Post for</div>
              <div className="text-2xl font-extrabold">{cur.company}</div>
              <div className="text-white/80">{cur.title} · {box + 1} / {ALL.length}</div>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
