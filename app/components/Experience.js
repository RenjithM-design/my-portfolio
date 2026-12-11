"use client";

import { useEffect, useRef } from "react";
import { aboutMyself, education, experience, links, numbers, skills, tools } from "../data";
import ResumeLink from "./ResumeLink";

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
              <ResumeLink>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 18a4 4 0 0 1-.6-7.95A6 6 0 0 1 18 9a4.5 4.5 0 0 1 0 9" />
                  <path d="M12 12v8M9 17l3 3 3-3" />
                </svg>
                Download CV
              </ResumeLink>
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
                </svg>
                LinkedIn: {links.linkedinHandle}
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
