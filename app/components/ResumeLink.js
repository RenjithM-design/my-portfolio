import { site } from "../data";

// Opens the resume (Google Drive) in a new browser tab.
export default function ResumeLink({ children, ...props }) {
  return (
    <a href={site.resumeUrl} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );
}
