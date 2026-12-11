"use client";

import Link from "next/link";
import { useLayoutEffect, useRef, useState } from "react";
import { hero, projects, work } from "../data";

// Tilted poses of the stacked cards in the hero (fractions of the stack box)
const POSE = [
  { x: -0.16, y: 0.06, r: -9 },
  { x: 0.14, y: -0.06, r: 8 },
  { x: 0.05, y: 0.1, r: 3 },
  { x: -0.04, y: -0.02, r: -4 },
];

const clamp = (v) => Math.min(1, Math.max(0, v));
/* smooth ease-in-out (quint) for each card's travel */
const ease = (t) => (t < 0.5 ? 16 * t ** 5 : 1 - (-2 * t + 2) ** 5 / 2);
const lerp = (a, b, t) => a + (b - a) * t;

export default function HeroWork() {
  const featured = projects.slice(0, work.featuredCount);
  const stackRef = useRef(null);
  const slotRefs = useRef([]);
  const cardRefs = useRef([]);
  const curRef = useRef(0);
  const [hov, setHov] = useState(-1);
  const [reduced, setReduced] = useState(false);

  useLayoutEffect(() => {
    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduced(RM);
    const stack = stackRef.current;
    const slots = slotRefs.current;
    const cards = cardRefs.current;
    let A = [],
      B = [],
      end = 1,
      tgt = 0,
      loop = 0;

    const paint = () => {
      if (!A.length) return;
      cards.forEach((c, i) => {
        if (!c) return;
        const t = ease(clamp(curRef.current * 1.18 - i * 0.06));
        const a = A[i],
          b = B[i];
        const s = lerp(a.w / b.w, 1, t);
        const x = lerp(a.cx, b.cx, t) - b.w / 2,
          y = lerp(a.cy, b.cy, t) - b.h / 2;
        c.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${lerp(a.r, 0, t).toFixed(3)}deg) scale(${s.toFixed(4)})`;
        c.style.zIndex = t > 0.995 ? 1 : 20 - i;
      });
    };

    const measure = () => {
      if (!stack) return;
      const sr = stack.getBoundingClientRect(),
        sy = window.scrollY,
        sx = window.scrollX;
      const w = Math.min(sr.width * 0.8, ((sr.height * 0.82) * 4) / 3),
        h = w * 0.75;
      A = POSE.map((o) => ({
        cx: sr.left + sx + sr.width / 2 + o.x * sr.width,
        cy: sr.top + sy + sr.height / 2 + o.y * sr.height,
        w,
        h,
        r: o.r,
      }));
      B = slots.map((s) => {
        const r = s.getBoundingClientRect();
        return { x: r.left + sx, y: r.top + sy, cx: r.left + sx + r.width / 2, cy: r.top + sy + r.height / 2, w: r.width, h: r.height };
      });
      cards.forEach((c, i) => {
        if (!c) return;
        c.style.width = B[i].w + "px";
        c.style.height = B[i].h + "px";
      });
      end = Math.max(1, B[0].y - (A[0].cy - A[0].h / 2) - 40);
      tgt = RM ? 1 : clamp(window.scrollY / end);
      curRef.current = tgt;
      paint();
    };

    /* the cards follow the scroll with a soft lag, so motion glides instead of jumping */
    const tick = () => {
      curRef.current += (tgt - curRef.current) * 0.1;
      if (Math.abs(tgt - curRef.current) < 0.0005) curRef.current = tgt;
      paint();
      loop = curRef.current === tgt ? 0 : requestAnimationFrame(tick);
    };

    const onScroll = () => {
      tgt = RM ? 1 : clamp(window.scrollY / end);
      if (!loop) loop = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    const ro = new ResizeObserver(() => measure());
    ro.observe(document.body);
    let alive = true;
    document.fonts?.ready.then(() => alive && measure());
    measure();

    return () => {
      alive = false;
      window.removeEventListener("scroll", onScroll);
      ro.disconnect();
      if (loop) cancelAnimationFrame(loop);
    };
  }, []);

  return (
    <>
      <section className="sec hero" id="top">
        <div>
          <span className="avail pill">
            <b></b>
            {hero.badge}
          </span>
          <h1>
            <span>{hero.titleTop}</span>
            {hero.titleBottom}
          </h1>
          <p className="lead">
            <b>{hero.leadStrong}</b> {hero.lead}
          </p>
          <a className="cta pill" href="#work" style={{ padding: "7px 26px" }}>
            {hero.cta}
          </a>
        </div>
        <div className="stack" id="stack" ref={stackRef} aria-hidden="true">
          {reduced &&
            featured.map((p, i) => (
              <div
                key={p.id}
                className="fc"
                style={{
                  left: `${10 + POSE[i].x * 100}%`,
                  top: `${12 + POSE[i].y * 100}%`,
                  width: "80%",
                  aspectRatio: "4/3",
                  height: "auto",
                  transform: `rotate(${POSE[i].r}deg)`,
                }}
              >
                <img src={p.images.thumb} alt="" decoding="async" />
              </div>
            ))}
        </div>
      </section>

      <section className="sec" id="work" style={{ paddingTop: "clamp(24px,4vw,56px)" }}>
        <div className="whead">
          <h2>{work.title}</h2>
          <p>{work.text}</p>
        </div>
        <div className="wgrid" id="wgrid">
          {featured.map((p, i) => (
            <div
              key={p.id}
              onMouseEnter={() => {
                if (curRef.current > 0.98) setHov(i);
              }}
              onMouseLeave={() => setHov(-1)}
            >
              <Link className="slot" href={`/projects/${p.id}`} aria-label={p.title} ref={(el) => (slotRefs.current[i] = el)} />
              <Link className="cap" href={`/projects/${p.id}`}>
                <h3>{p.title}</h3>
                <span>
                  {p.category}
                  <i></i>
                  {p.platform}
                  <em>→</em>
                </span>
              </Link>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 36 }}>
          <Link className="cta pill" href="/projects" style={{ padding: "7px 26px" }}>
            {work.cta}
          </Link>
        </div>
      </section>

      {/* cards that fly from the hero stack into the project grid as you scroll */}
      <div id="fly" style={{ position: "absolute", left: 0, top: 0, width: 0, height: 0, zIndex: 20, pointerEvents: "none" }} aria-hidden="true">
        {featured.map((p, i) => (
          <div key={p.id} className={`fc${hov === i ? " hov" : ""}`} ref={(el) => (cardRefs.current[i] = el)} style={{ width: 0, height: 0 }}>
            <img src={p.images.thumb} alt="" decoding="async" />
            <span className="vp">
              View project <b>↗</b>
            </span>
          </div>
        ))}
      </div>
    </>
  );
}
