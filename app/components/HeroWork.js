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
// How quickly the cards catch up with the scroll, in ms (higher = softer)
const FOLLOW = 90;
const lerp = (a, b, t) => a + (b - a) * t;

// Phones, tablets and reduced motion: no flying cards. The stack stays in the hero and the
// grid shows its own images, so everything scrolls normally. Keep in sync with globals.css.
const STATIC = "(max-width:820px), (prefers-reduced-motion:reduce)";

export default function HeroWork() {
  const featured = projects.slice(0, work.featuredCount);
  const stackRef = useRef(null);
  const workRef = useRef(null);
  const slotRefs = useRef([]);
  const cardRefs = useRef([]);
  const curRef = useRef(0);
  const [hov, setHov] = useState(-1);

  useLayoutEffect(() => {
    const still = window.matchMedia(STATIC);
    const stack = stackRef.current;
    const slots = slotRefs.current;
    const cards = cardRefs.current;
    let A = [],
      B = [],
      end = 1,
      tgt = 0,
      loop = 0,
      last = 0,
      ready = false;

    const paint = () => {
      if (!A.length) return;
      cards.forEach((c, i) => {
        if (!c) return;
        // linear: every card moves in step with the scroll, at one constant speed
        const t = curRef.current;
        const a = A[i],
          b = B[i];
        const s = lerp(a.w / b.w, 1, t);
        const x = lerp(a.cx, b.cx, t) - b.w / 2,
          y = lerp(a.cy, b.cy, t) - b.h / 2;
        c.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${lerp(a.r, 0, t).toFixed(3)}deg) scale(${s.toFixed(4)})`;
        c.style.zIndex = t > 0.995 ? 1 : 20 - i;
      });
    };

    const progress = () => clamp(window.scrollY / end);

    const measure = () => {
      if (still.matches) {
        ready = false;
        return;
      }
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
      // finish by the time the "Latest projects" heading reaches its #work link position
      const workStop = workRef.current.getBoundingClientRect().top + sy - parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop || 0);
      end = Math.max(1, Math.min(B[0].y - (A[0].cy - A[0].h / 2) - 40, workStop));
      tgt = progress();
      // only snap on first load; later layout changes must not make the cards jump
      if (!ready) curRef.current = tgt;
      ready = true;
      paint();
      start();
    };

    /* a soft follow rounds off the start, the landing and uneven touch scrolling;
       time-based, so it feels the same on 60Hz and 120Hz screens */
    const tick = (now) => {
      const dt = Math.max(0, now - last);
      last = now;
      tgt = progress(); // read every frame: scroll events can arrive late or unevenly
      curRef.current += (tgt - curRef.current) * (1 - Math.exp(-dt / FOLLOW));
      if (Math.abs(tgt - curRef.current) < 0.0002) curRef.current = tgt;
      paint();
      loop = curRef.current === tgt ? 0 : requestAnimationFrame(tick);
    };
    const start = () => {
      if (loop || curRef.current === tgt) return;
      last = performance.now();
      loop = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      if (still.matches) return;
      tgt = progress();
      start();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    still.addEventListener("change", measure);
    const ro = new ResizeObserver(() => measure());
    ro.observe(document.body);
    let alive = true;
    document.fonts?.ready.then(() => alive && measure());
    measure();

    return () => {
      alive = false;
      window.removeEventListener("scroll", onScroll);
      still.removeEventListener("change", measure);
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
          {featured.map((p, i) => (
            <div
              key={p.id}
              className="fc"
              style={{
                left: `${50 + POSE[i].x * 100}%`,
                top: `${50 + POSE[i].y * 100}%`,
                transform: `translate(-50%,-50%) rotate(${POSE[i].r}deg)`,
                zIndex: featured.length - i,
              }}
            >
              <img src={p.images.thumb} alt="" decoding="async" />
            </div>
          ))}
        </div>
      </section>

      <section className="sec" id="work" ref={workRef} style={{ paddingTop: "clamp(24px,4vw,56px)" }}>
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
              <Link className="slot pc" href={`/projects/${p.id}`} aria-label={p.title} ref={(el) => (slotRefs.current[i] = el)}>
                <img src={p.images.thumb} alt="" decoding="async" />
                <span className="vp">
                  View project <b>↗</b>
                </span>
              </Link>
              <Link className="cap" href={`/projects/${p.id}`}>
                <h3>{p.title}</h3>
                <span>
                  {p.category}
                  <i></i>
                  {p.platform}
                  <em aria-hidden="true">
            <b>↗</b>
          </em>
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
