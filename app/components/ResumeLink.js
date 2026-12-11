"use client";

import { site } from "../data";

// Opens the resume modal instead of navigating to the PDF (same as data-resume in the design).
export default function ResumeLink({ children, ...props }) {
  return (
    <a
      href={site.resumePdf}
      onClick={(e) => {
        e.preventDefault();
        window.dispatchEvent(new Event("open-resume"));
      }}
      {...props}
    >
      {children}
    </a>
  );
}
