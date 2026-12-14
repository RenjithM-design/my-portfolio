import Link from "next/link";

// Project tile used on the /projects listing
export default function ProjectCard({ project: p }) {
  return (
    <div>
      <Link className="pimg pc" href={`/projects/${p.id}`} aria-label={p.title}>
        <img src={p.images.thumb} alt="" decoding="async" />
        <span className="vp">
          View project <b>↗</b>
        </span>
      </Link>
      <Link className="cap" href={`/projects/${p.id}`}>
        <h3>{p.title}</h3>
        <span>
          {p.category}
          <i></i>
          {p.platform}
          <em aria-hidden="true">
            <b>↗</b>
          </em>
        </span>
      </Link>
    </div>
  );
}
