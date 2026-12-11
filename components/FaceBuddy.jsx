"use client";
import { useState } from "react";

export default function FaceBuddy() {
  const [shaking, setShaking] = useState(false);

  return (
    <button
      type="button"
      aria-label="Hire Me"
      onClick={() => setShaking(true)}
      className="fixed bottom-5 left-5 z-50 border-0 bg-transparent p-0 group"
    >
      <span className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border-2 border-ink bg-paper px-3 py-1 text-xs font-bold text-ink shadow-[2px_2px_0_rgb(var(--c-ink))]">
        Please Hire Me🙏
      </span>
      <span
        onAnimationEnd={() => setShaking(false)}
        className={`block h-28 w-28 md:h-52 md:w-52 ${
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
