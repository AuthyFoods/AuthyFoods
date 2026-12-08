"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const CLONES = 3; // must cover the most slides visible at once
const DURATION = 600; // ms, keep in sync with the duration-[600ms] class below
const AUTOPLAY = 3000;

// Endless carousel: 1 / 2 / 3 slides by screen width, with swipe, arrows, dots and autoplay.
export default function InfiniteSlider({ slides, label }) {
  const count = slides.length;
  const [index, setIndex] = useState(CLONES);
  const [animate, setAnimate] = useState(true);
  const [drag, setDrag] = useState(0);
  const [hover, setHover] = useState(false);
  const [paused, setPaused] = useState(false);
  const startX = useRef(null);

  // copies on both ends make the loop seamless
  const track = [...slides.slice(-CLONES), ...slides, ...slides.slice(0, CLONES)];
  const outside = index < CLONES || index >= CLONES + count;
  const active = (((index - CLONES) % count) + count) % count;

  const move = useCallback(
    (step) => {
      // wait for the jump back before moving past the copies
      setIndex((i) => (i < CLONES || i >= CLONES + count ? i : i + step));
    },
    [count],
  );

  // after sliding onto a copy, jump (without animation) to the real slide
  useEffect(() => {
    if (!outside) return;
    const timer = setTimeout(() => {
      setAnimate(false);
      setIndex(CLONES + active);
    }, DURATION);
    return () => clearTimeout(timer);
  }, [outside, active]);

  useEffect(() => {
    if (animate) return;
    let second = 0;
    const first = requestAnimationFrame(() => {
      second = requestAnimationFrame(() => setAnimate(true));
    });
    return () => {
      cancelAnimationFrame(first);
      cancelAnimationFrame(second);
    };
  }, [animate]);

  useEffect(() => {
    if (paused || hover || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => move(1), AUTOPLAY);
    return () => clearInterval(timer);
  }, [paused, hover, move]);

  const endDrag = () => {
    if (startX.current === null) return;
    if (Math.abs(drag) > 50) move(drag < 0 ? 1 : -1);
    startX.current = null;
    setDrag(0);
  };

  const button =
    "flex h-10 w-10 shrink-0 sm:h-11 sm:w-11 items-center justify-center rounded-full border border-brand-200 bg-white text-brand-800 shadow-card transition hover:bg-brand-700 hover:text-white";

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <div
        className="cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing"
        onPointerDown={(e) => {
          startX.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => startX.current !== null && setDrag(e.clientX - startX.current)}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div
          className={`flex [--slide:100%] md:[--slide:50%] lg:[--slide:33.3333%] ${
            animate && !drag ? "transition-transform duration-[600ms] ease-out motion-reduce:transition-none" : ""
          }`}
          style={{ transform: `translateX(calc(var(--slide) * ${-index} + ${drag}px))` }}
        >
          {track.map((slide, i) => (
            <div
              key={i}
              className="w-[var(--slide)] shrink-0 px-2.5 py-4"
              aria-hidden={i < CLONES || i >= CLONES + count ? true : undefined}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-2 sm:gap-4">
        <button type="button" onClick={() => move(-1)} className={button} aria-label="Previous review">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(CLONES + i)}
              aria-label={`Go to review ${i + 1}`}
              aria-current={i === active}
              className={`h-2.5 rounded-full transition-all ${i === active ? "w-7 bg-brand-700" : "w-2.5 bg-brand-200"}`}
            />
          ))}
        </div>

        <button type="button" onClick={() => move(1)} className={button} aria-label="Next review">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className={button}
          aria-label={paused ? "Play slider" : "Pause slider"}
        >
          {paused ? <Play className="h-4 w-4" aria-hidden="true" /> : <Pause className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
    </div>
  );
}
