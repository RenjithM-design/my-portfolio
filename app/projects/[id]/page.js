import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, site } from "../../data";

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  return { title: p ? `${p.title} · ${site.name}` : site.title };
}

const ImageRows = ({ project, rows, cls }) =>
  rows.map((row, i) => (
    <div key={i} className={`irow${cls} n${row.length}`}>
      {row.map((key) => (
        <div key={key}>
          <img src={project.images[key]} alt="" decoding="async" />
        </div>
      ))}
    </div>
  ));

export default async function ProjectPage({ params }) {
  const { id } = await params;
  const i = projects.findIndex((x) => x.id === id);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const c = p.caseStudy;
  const g = c.gallery;

  return (
    <div className="vw cs3">
      <Link className="back" href="/projects">
        ← All projects
      </Link>
      <header className="c3h">
        <h1>{p.title}</h1>
        <p>{c.intro}</p>
        <dl className="kv">
          {c.meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>
        {p.live && (
          <a className="cta pill" href={p.live} target="_blank" rel="noopener noreferrer" style={{ padding: "7px 24px" }}>
            View live template ↗
          </a>
        )}
      </header>
      <ImageRows project={p} rows={g.hero} cls=" itop" />
      <section className="tx">
        <h2>Challenge</h2>
        <p>{c.challenge}</p>
      </section>
      <section className="tx">
        <h2>Results</h2>
        {c.results.map((r) => (
          <p className="res" key={r}>
            {r}
          </p>
        ))}
      </section>
      <section className="st4">
        {c.stats.map((s) => (
          <div key={s.label} className={s.value ? "" : "empty"}>
            <b>{s.value || "—"}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </section>
      <ImageRows project={p} rows={g.afterStats} cls=" ap" />
      <section className="tx">
        <h2>Process</h2>
        <ol className="steps">
          {c.process.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <ImageRows project={p} rows={g.afterProcess} cls=" wide" />
      <section className="tx">
        <h2>Design approach</h2>
        <p>{c.approach}</p>
      </section>
      <ImageRows project={p} rows={g.afterApproach} cls=" ap" />
      <section className="tx">
        <h2>Impact</h2>
        <p>{c.impact}</p>
      </section>
      <section className="tx">
        <h2>Conclusion</h2>
        <p>{c.conclusion}</p>
      </section>
      <Link className="next" href={`/projects/${next.id}`}>
        <div>
          <small>Next project</small>
          <h3>{next.title} →</h3>
        </div>
        <div className="pimg">
          <img src={next.images.thumb} alt="" decoding="async" />
        </div>
      </Link>
    </div>
  );
}
