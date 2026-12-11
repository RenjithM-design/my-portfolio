"use client";

import { useState } from "react";
import { services } from "../data";

export default function Services() {
  const [active, setActive] = useState(0);
  const hoverable = () => typeof window !== "undefined" && window.matchMedia("(hover:hover)").matches;

  return (
    <section className="sec" id="services" hidden={!services.show}>
      <div className="svc-h">
        <h2>
          <span>{services.titleGrey}</span>
          <br />
          {services.title}
        </h2>
        <p>{services.text}</p>
      </div>
      <div className="sgrid" id="sgrid">
        {services.items.map((s, i) => (
          <button
            key={s.title}
            className={`sc${active === i ? " on" : ""}`}
            type="button"
            aria-expanded={active === i}
            onMouseEnter={() => hoverable() && setActive(i)}
            onClick={() => setActive(i)}
            onFocus={() => setActive(i)}
          >
            <div className="im">
              <img src={s.image} alt={`${s.title} illustration`} loading="lazy" decoding="async" />
            </div>
            <div className="tx">
              <h3>{s.title}</h3>
              <div className="more">
                <div>
                  <p>{s.text}</p>
                  <div className="tline">
                    <span>Timeline</span>
                    <b>{s.timeline}</b>
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
