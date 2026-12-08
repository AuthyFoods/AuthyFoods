"use client";

import { useEffect, useRef } from "react";

// A <section> that publishes the mouse position as CSS variables --px / --py (-1 to 1).
// Children react through the .parallax and .tilt-3d classes in globals.css.
export default function ParallaxSection({ children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    // only for a real mouse, and never when the user asked for reduced motion
    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!el || !allowed.matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;
    let targetX = 0;
    let targetY = 0;

    const tick = () => {
      // ease towards the mouse so the movement feels smooth
      x += (targetX - x) * 0.08;
      y += (targetY - y) * 0.08;
      el.style.setProperty("--px", x.toFixed(4));
      el.style.setProperty("--py", y.toFixed(4));
      const moving = Math.abs(targetX - x) > 0.001 || Math.abs(targetY - y) > 0.001;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onMove = (e) => {
      const box = el.getBoundingClientRect();
      targetX = ((e.clientX - box.left) / box.width) * 2 - 1;
      targetY = ((e.clientY - box.top) / box.height) * 2 - 1;
      start();
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      start();
    };

    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={ref} {...props}>
      {children}
    </section>
  );
}
