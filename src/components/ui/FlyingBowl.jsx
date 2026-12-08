"use client";

import { useEffect, useRef } from "react";
import { images } from "@/data/images";

const RATIO = 1200 / 792; // shape of the hero bowl picture
const MAX_TILT = 30; // how far the bowl leans in mid-air (degrees)

// layout position on the page, ignoring any running transform animations
function pageBox(el) {
  let x = 0;
  let y = 0;
  for (let node = el; node; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

// where a "contain" picture actually sits inside its box
function picture(box, alignBottom) {
  const w = Math.min(box.w, box.h * RATIO);
  const h = w / RATIO;
  return { w, cx: box.x + box.w / 2, cy: alignBottom ? box.y + box.h - h / 2 : box.y + box.h / 2 };
}

// As the page scrolls, the hero bowl takes off, leans and lands in the element marked data-fly-to.
export default function FlyingBowl() {
  const flyer = useRef(null);

  useEffect(() => {
    const bowl = flyer.current;
    const from = document.querySelector("[data-fly-from]");
    const to = document.querySelector("[data-fly-to]");
    if (!bowl || !from || !to || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = 0;
    let now = null; // where the flying bowl is right now (null = resting in the page)
    let rest = "hero"; // where it was resting last

    // where the bowl should be for the current scroll position
    const measure = () => {
      const source = pageBox(from);
      const target = pageBox(to);
      const end = target.y + target.h / 2 - window.innerHeight * 0.55; // scroll position where it lands
      const p = end > 0 ? Math.min(Math.max(window.scrollY / end, 0), 1) : 1;
      const a = picture(source, window.innerWidth >= 1024);
      const b = picture(target, false);
      const ease = p * p * (3 - 2 * p);
      const arc = Math.sin(Math.PI * p);
      const at = (t, w, x, y) => ({ t, w, x, y: y - window.scrollY });
      return {
        p,
        base: a.w,
        hero: at(0, a.w, a.cx, a.cy),
        card: at(1, b.w, b.cx, b.cy),
        goal: at(
          ease,
          (a.w + (b.w - a.w) * ease) * (1 + arc * 0.08),
          a.cx + (b.cx - a.cx) * ease + arc * window.innerWidth * 0.14, // swings out to the right
          a.cy + (b.cy - a.cy) * ease - arc * 40,
        ),
      };
    };

    const park = (where) => {
      rest = where;
      now = null;
      bowl.style.display = "none";
      from.style.visibility = where === "hero" ? "" : "hidden";
      to.style.opacity = where === "card" ? "1" : "0";
    };

    const draw = (time) => {
      const dt = last ? Math.min(time - last, 50) : 16;
      last = time;
      const { p, base, hero, card, goal } = measure();
      const home = p <= 0.005 ? "hero" : p >= 1 ? "card" : null;

      if (!now) {
        if (home === rest) {
          frame = 0;
          return;
        }
        now = { ...(rest === "hero" ? hero : card) }; // take off from where it was resting
      }

      // glide towards the goal instead of jumping with every scroll step
      const k = 1 - Math.exp(-dt / 130);
      let gap = 0;
      for (const key of ["t", "w", "x", "y"]) {
        now[key] += (goal[key] - now[key]) * k;
        gap = Math.max(gap, Math.abs(goal[key] - now[key]) * (key === "t" ? 300 : 1));
      }

      if (home && gap < 1.5) {
        park(home);
        frame = 0;
        return;
      }

      const landing = Math.min(Math.max((now.t - 0.88) / 0.12, 0), 1); // cross-fade into the card photo
      from.style.visibility = "hidden";
      to.style.opacity = String(landing);
      bowl.style.display = "block";
      bowl.style.width = `${base}px`;
      bowl.style.opacity = String(1 - landing);
      bowl.style.transform = `translate3d(${now.x - base / 2}px, ${now.y - base / RATIO / 2}px, 0) rotate(${Math.sin(Math.PI * now.t) * MAX_TILT}deg) scale(${now.w / base})`;
      // stop the loop once it has settled mid-air; the next scroll starts it again
      frame = !home && gap < 0.3 ? 0 : requestAnimationFrame(draw);
    };
    const schedule = () => {
      if (frame) return;
      last = 0;
      frame = requestAnimationFrame(draw);
    };

    // if the page opens already scrolled, start in the right place without flying
    const initial = measure().p;
    if (initial >= 1) park("card");
    else {
      park("hero");
      if (initial > 0.005) schedule();
    }

    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
      from.style.visibility = "";
      to.style.opacity = "";
      bowl.style.display = "none";
    };
  }, []);

  return (
    // plain <img>: it is the same file the hero already loaded, resized every frame
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={flyer}
      src={images.heroBowl.src}
      alt=""
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-40 hidden will-change-transform drop-shadow-[0_30px_30px_rgba(31,59,18,0.35)]"
    />
  );
}
