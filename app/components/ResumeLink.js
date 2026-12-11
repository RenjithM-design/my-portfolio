import { site } from "../data";

// Opens the resume PDF in a new browser tab.
export default function ResumeLink({ children, ...props }) {
  return (
    <a href={site.resumePdf} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}
