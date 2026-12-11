"use client";
import { useEffect, useRef, useState } from "react";

const REST = 56; // cord length at rest (px)
const MAX_PULL = 70; // how far the cord can stretch
const TRIGGER = 32; // pull distance that flips the theme

const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function LampCord() {
  const [dark, setDark] = useState(false);
  const [pull, setPull] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [swing, setSwing] = useState(0);
  const knobRef = useRef(null);
  const startY = useRef(0);
  const moved = useRef(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const root = document.documentElement;
    const next = !root.classList.contains("dark");
    const apply = () => {
      root.classList.toggle("dark", next);
      try {
        localStorage.setItem("theme", next ? "dark" : "light");
      } catch {}
    };
    setDark(next);

    if (!document.startViewTransition || reducedMotion()) {
      apply();
      return;
    }

    // New theme spreads out in a circle from the cord's knob, like a light switching.
    const r = knobRef.current.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 700, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" }
      );
    });
  };

  const springBack = () => {
    setPull(0);
    setSwing((s) => s + 1);
  };

  // A click or key press gives the cord a quick tug instead of a drag.
  const tug = () => {
    setPull(TRIGGER);
    toggle();
    setTimeout(springBack, 140);
  };

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    startY.current = e.clientY;
    moved.current = false;
    setDragging(true);
  };

  const onPointerMove = (e) => {
    if (!dragging) return;
    const dy = Math.max(0, e.clientY - startY.current);
    if (dy > 4) moved.current = true;
    // Rubber-band resistance: the further you pull, the harder it gets.
    setPull(MAX_PULL * (1 - Math.exp(-dy / MAX_PULL)));
  };

  const onPointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (!moved.current) {
      tug();
      return;
    }
    if (pull >= TRIGGER) toggle();
    springBack();
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      tug();
    }
  };

  const swingClass = swing === 0 ? "" : swing % 2 ? "cord-swing-a" : "cord-swing-b";

  return (
    <div className="fixed right-5 top-5 z-40 md:right-8">
      <div className={`flex origin-top flex-col items-center ${swingClass}`}>
        {/* ceiling mount */}
        <span className="h-1.5 w-4 rounded-b-sm bg-muted/60" />
        {/* cord */}
        <span
          className="w-0.5 bg-muted/70"
          style={{
            height: REST + pull,
            transition: dragging ? "none" : "height .5s cubic-bezier(.34,1.56,.64,1)",
          }}
        />
        {/* pull knob */}
        <button
          ref={knobRef}
          type="button"
          role="switch"
          aria-checked={dark}
          aria-label="Dark mode: pull the cord"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onKeyDown={onKeyDown}
          className="group relative -mt-px grid h-8 w-6 cursor-grab touch-none place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-brand active:cursor-grabbing"
        >
          <span className="h-6 w-4 rounded-b-full rounded-t-md bg-brand shadow-[0_3px_8px_rgba(0,0,0,0.25)]" />
          <span className="pointer-events-none absolute right-full top-1/2 mr-2 -translate-y-1/2 whitespace-nowrap rounded-full bg-ink px-2.5 py-1 text-xs font-semibold text-cream opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
            {dark ? "Pull for light" : "Pull for dark"}
          </span>
        </button>
      </div>
    </div>
  );
}
