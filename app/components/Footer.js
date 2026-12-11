import { footer, links, site } from "../data";
import ResumeLink from "./ResumeLink";

export default function Footer() {
  return (
    <footer className="ft" id="contact">
      <div className="in">
        <h2>
          {footer.title}
          <span>{footer.titleGrey}</span>
        </h2>
        <div className="fcols">
          <div>
            <small>Email</small>
            <a className="v" href={`mailto:${links.email}`}>
              {links.email}
            </a>
          </div>
          <div>
            <small>Call me</small>
            <a className="v" href={`tel:${links.phone}`}>
              {links.phoneDisplay}
            </a>
          </div>
          <div>
            <small>Social</small>
            <div className="soc2">
              <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="3" y="9" width="4" height="12" />
                  <circle cx="5" cy="5" r="2.2" />
                  <path d="M10 9h3.8v1.8c.6-1.1 2-2.1 4-2.1 3.3 0 4.2 2 4.2 5.2V21h-4v-6.3c0-1.5-.3-2.7-1.9-2.7-1.7 0-2.1 1.2-2.1 2.7V21h-4z" />
                </svg>
              </a>
              <a href={links.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance" style={{ fontWeight: 700, fontSize: 15 }}>
                Bē
              </a>
              <ResumeLink className="cv">
                Resume{" "}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 4v11M7 10l5 5 5-5M4 20h16" />
                </svg>
              </ResumeLink>
            </div>
          </div>
        </div>
        <div className="fbot">
          <span className="mono">{site.copyright}</span>
          <a href="/#top">
            Back to top <i>↑</i>
          </a>
        </div>
      </div>
    </footer>
  );
}
