"use client";

import { useEffect, useRef } from "react";
import { aboutMyself, education, experience, links, numbers, skills, tools } from "../data";

const Entries = ({ items }) =>
  items.map((e) => (
    <div className="ent" key={e.when + e.what}>
      <div className="when mono">{e.when}</div>
      <div className="what mono">{e.what}</div>
      <p>{e.text}</p>
    </div>
  ));

export default function Experience() {
  const tlRef = useRef(null);
  const fillRef = useRef(null);

  // the timeline rail fills in as you scroll through the section
  useEffect(() => {
    let raf = 0;
    const tlFill = () => {
      const r = tlRef.current.getBoundingClientRect();
      const v = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      fillRef.current.style.height = v * 100 + "%";
    };
    const onScroll = () => {
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          tlFill();
        });
    };
    tlFill();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="sec" id="experience">
      <div className="tl" id="tl" ref={tlRef}>
        <div className="rail">
          <i id="fill" ref={fillRef}></i>
        </div>

        <div className="row">
          <div className="lab mono">About myself</div>
          <div className="dot"></div>
          <div className="box">
            <p>{aboutMyself}</p>
            <div className="mrow mono">
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
                </svg>
                LinkedIn: {links.linkedinHandle}
              </a>
              <a href={links.behance} target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7.4 6.2c.7 0 1.3.06 1.86.18.56.12 1.03.32 1.43.59.4.27.7.63.92 1.08.22.45.33 1 .33 1.65 0 .71-.16 1.3-.49 1.77-.32.47-.8.86-1.43 1.16.87.25 1.52.69 1.94 1.31.43.63.64 1.38.64 2.26 0 .71-.14 1.33-.41 1.84-.28.52-.65.94-1.12 1.27-.47.33-1 .57-1.61.73-.6.16-1.22.23-1.86.23H.5V6.2zm-.4 5.3c.55 0 1.01-.13 1.37-.4.36-.26.54-.69.54-1.28 0-.33-.06-.6-.18-.8a1.3 1.3 0 0 0-.47-.5 1.96 1.96 0 0 0-.68-.25 4.1 4.1 0 0 0-.8-.07H3.55v3.3zm.18 5.58c.3 0 .59-.03.86-.09.27-.06.52-.16.73-.3.21-.15.38-.34.5-.58.13-.24.19-.55.19-.93 0-.73-.21-1.26-.62-1.57-.41-.32-.96-.47-1.64-.47H3.55v3.94zm10.22-.04c.42.41 1.03.62 1.82.62.56 0 1.05-.14 1.46-.43.4-.28.65-.58.75-.9h2.49c-.4 1.24-1.01 2.12-1.83 2.66-.82.53-1.82.8-2.99.8-.81 0-1.54-.13-2.19-.39a4.55 4.55 0 0 1-1.64-1.11 5 5 0 0 1-1.04-1.71 6.3 6.3 0 0 1-.37-2.2c0-.77.13-1.49.38-2.15.25-.66.61-1.24 1.07-1.72.46-.48 1.01-.86 1.65-1.14a5.3 5.3 0 0 1 2.12-.41c.86 0 1.62.17 2.27.51.64.34 1.17.79 1.59 1.36.41.57.71 1.22.89 1.95.18.73.25 1.49.2 2.29h-7.43c0 .8.27 1.57.8 1.97zm3.25-5.4c-.33-.37-.9-.56-1.58-.56-.44 0-.81.07-1.1.22-.3.15-.53.34-.71.56-.18.23-.3.46-.37.71-.07.25-.11.47-.13.67h4.6c-.13-.72-.37-1.24-.71-1.6zM14.5 6.9h5.77v1.4H14.5z" />
                </svg>
                Behance: {links.behanceHandle}
              </a>
              <a href="#contact">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </svg>
                {links.email}
              </a>
            </div>
            <div className="nums mono">
              {numbers.map((n) => (
                <div key={n.label}>
                  <b>{n.value}</b>
                  <span>{n.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="row">
          <div className="lab mono">Skills</div>
          <div className="dot"></div>
          <div className="box">
            <div className="chips mono" id="chips">
              {skills.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
            <div className="tools" id="tools">
              {tools.map((t) => (
                <span className="tool" tabIndex={0} key={t.name}>
                  <i className="lg">
                    <img src={t.logo} alt={t.name} />
                  </i>
                  <b>{t.name}</b>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="row">
          <div className="lab mono">Experience</div>
          <div className="dot"></div>
          <div className="box mono-ents" id="exp">
            <Entries items={experience} />
          </div>
        </div>

        <div className="row">
          <div className="lab mono">Education</div>
          <div className="dot"></div>
          <div className="box" id="edu">
            <Entries items={education} />
          </div>
        </div>
      </div>
    </section>
  );
}
