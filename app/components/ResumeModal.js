"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "../data";

export default function ResumeModal() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef(null);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("open-resume", onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("open-resume", onOpen);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeRef.current?.focus();
  }, [open]);

  return (
    <div
      className={`rmod${open ? " open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Resume"
      onClick={(e) => {
        if (e.target === e.currentTarget) setOpen(false);
      }}
    >
      <div className="rbox">
        <div className="rbar">
          <b>
            Resume<span className="rname"> — {site.name}</span>
          </b>
          <a className="dk" href={site.resumePdf} target="_blank" rel="noopener">
            Open PDF
          </a>
          <button type="button" ref={closeRef} aria-label="Close" onClick={() => setOpen(false)}>
            &#x2715;
          </button>
        </div>
        <div className="rscroll">
          <img src={site.resumeImage} alt={`Resume of ${site.name}, ${site.role}`} loading="lazy" width="1653" height="2339" />
        </div>
      </div>
    </div>
  );
}
