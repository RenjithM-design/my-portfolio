import { about, links, site } from "../data";

export default function About() {
  const items = about.marquee.map((m) => (
    <span className="logo" key={m.label}>
      <img src={m.icon} alt="" width="28" height="28" />
      {m.label}
    </span>
  ));
  return (
    <section className="sec" id="about">
      <div className="prof">
        <div className="pcard">
          <img className="photo" src={site.portrait} alt={`Portrait of ${site.name}`} width="1000" height="820" loading="lazy" />
          <h3>{site.name}</h3>
          <p>
            {site.role} · {site.location}
          </p>
          <div className="soc">
            <a href={links.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56z" />
              </svg>
            </a>
            <a href={links.behance} target="_blank" rel="noopener noreferrer" aria-label="Behance" title="Behance">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M7.4 6.2c.7 0 1.3.06 1.86.18.56.12 1.03.32 1.43.59.4.27.7.63.92 1.08.22.45.33 1 .33 1.65 0 .71-.16 1.3-.49 1.77-.32.47-.8.86-1.43 1.16.87.25 1.52.69 1.94 1.31.43.63.64 1.38.64 2.26 0 .71-.14 1.33-.41 1.84-.28.52-.65.94-1.12 1.27-.47.33-1 .57-1.61.73-.6.16-1.22.23-1.86.23H.5V6.2zm-.4 5.3c.55 0 1.01-.13 1.37-.4.36-.26.54-.69.54-1.28 0-.33-.06-.6-.18-.8a1.3 1.3 0 0 0-.47-.5 1.96 1.96 0 0 0-.68-.25 4.1 4.1 0 0 0-.8-.07H3.55v3.3zm.18 5.58c.3 0 .59-.03.86-.09.27-.06.52-.16.73-.3.21-.15.38-.34.5-.58.13-.24.19-.55.19-.93 0-.73-.21-1.26-.62-1.57-.41-.32-.96-.47-1.64-.47H3.55v3.94zm10.22-.04c.42.41 1.03.62 1.82.62.56 0 1.05-.14 1.46-.43.4-.28.65-.58.75-.9h2.49c-.4 1.24-1.01 2.12-1.83 2.66-.82.53-1.82.8-2.99.8-.81 0-1.54-.13-2.19-.39a4.55 4.55 0 0 1-1.64-1.11 5 5 0 0 1-1.04-1.71 6.3 6.3 0 0 1-.37-2.2c0-.77.13-1.49.38-2.15.25-.66.61-1.24 1.07-1.72.46-.48 1.01-.86 1.65-1.14a5.3 5.3 0 0 1 2.12-.41c.86 0 1.62.17 2.27.51.64.34 1.17.79 1.59 1.36.41.57.71 1.22.89 1.95.18.73.25 1.49.2 2.29h-7.43c0 .8.27 1.57.8 1.97zm3.25-5.4c-.33-.37-.9-.56-1.58-.56-.44 0-.81.07-1.1.22-.3.15-.53.34-.71.56-.18.23-.3.46-.37.71-.07.25-.11.47-.13.67h4.6c-.13-.72-.37-1.24-.71-1.6zM14.5 6.9h5.77v1.4H14.5z" />
              </svg>
            </a>
            <a href={`mailto:${links.email}`} aria-label={`Email ${links.email}`} title={links.email}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2.5" y="4.5" width="19" height="15" rx="3" />
                <path d="m3.5 7 8.5 6 8.5-6" />
              </svg>
            </a>
          </div>
        </div>
        <div>
          <p className="statement">
            {about.statement} <span>{about.statementGrey}</span>
          </p>
          <div className="tlabel mono">{about.marqueeLabel}</div>
          <div className="marq">
            <div className="mtrack" id="mtrack">
              {items}
              {about.marquee.map((m) => (
                <span className="logo" key={`dup-${m.label}`} aria-hidden="true">
                  <img src={m.icon} alt="" width="28" height="28" />
                  {m.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
