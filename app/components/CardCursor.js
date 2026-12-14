"use client";

import { useEffect } from "react";

// Project cards: the "View project" pill follows the mouse inside the image.
// Writes the pointer position, relative to the hovered card, to --mx / --my on <html>.
export default function CardCursor() {
  useEffect(() => {
    const root = document.documentElement;
    let x = -1, y = -1, frame = 0;

    const update = () => {
      frame = 0;
      const card = document.elementFromPoint(x, y)?.closest(".pc");
      if (!card) return;
      const r = card.getBoundingClientRect();
      root.style.setProperty("--mx", `${x - r.left}px`);
      root.style.setProperty("--my", `${y - r.top}px`);
    };
    const queue = () => {
      if (x >= 0 && !frame) frame = requestAnimationFrame(update);
    };
    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      queue();
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", queue);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
