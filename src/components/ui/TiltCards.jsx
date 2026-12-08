"use client";

import { useEffect } from "react";

const MAX_TILT = 8; // degrees

// Cards marked with data-tilt lean towards the mouse in 3D, with a soft glare (see globals.css).
export default function TiltCards() {
  useEffect(() => {
    // real mouse only, and never when the user asked for reduced motion
    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!allowed.matches) return;

    const cleanups = [...document.querySelectorAll("[data-tilt]")].map((card) => {
      const onMove = (e) => {
        const box = card.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width;
        const y = (e.clientY - box.top) / box.height;
        const rotateX = (0.5 - y) * MAX_TILT;
        const rotateY = (x - 0.5) * MAX_TILT;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        card.style.setProperty("--mx", `${x * 100}%`);
        card.style.setProperty("--my", `${y * 100}%`);
      };
      const onLeave = () => (card.style.transform = "");

      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      return () => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
        onLeave();
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return null;
}
