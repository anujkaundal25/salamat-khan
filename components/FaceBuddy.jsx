"use client";
import { useState } from "react";

export default function FaceBuddy() {
  const [shaking, setShaking] = useState(false);
  const [clicked, setClicked] = useState(false);

  return (
    <button
      type="button"
      aria-label="Hire Me"
      onClick={() => {
        setShaking(true);
        setClicked(true);
      }}
      className="fixed bottom-5 right-5 z-50 border-0 bg-transparent p-0 group"
    >
      <span className={`absolute -top-9 right-2 whitespace-nowrap rounded-full border-2 border-ink bg-white px-3 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_#2A1409] transition-opacity ${
        clicked ? "opacity-100" : "opacity-0 group-hover:opacity-100"
      }`}>
        Hire Me
      </span>
      <span
        onAnimationEnd={() => setShaking(false)}
        className={`block h-20 w-20 md:h-24 md:w-24 ${
          shaking ? "face-shake" : "face-bob"
        }`}
      >
        <img
          src="/face-cutout.png"
          alt="Salamat Khan cartoon face"
          className="h-full w-full object-contain select-none"
          draggable={false}
        />
      </span>
    </button>
  );
}
