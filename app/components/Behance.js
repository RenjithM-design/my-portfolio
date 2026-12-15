import { behance, links } from "../data";
import { getBehancePosts } from "../behance-feed";

const Card = ({ item, dup }) => (
  <a className="bec" href={item.href} target="_blank" rel="noopener noreferrer" tabIndex={dup ? -1 : undefined}>
    <img src={item.image} alt={`${item.title}, ${item.text}`} width="808" height="632" loading="lazy" />
    <span className="bet">
      <b>{item.title}</b>
      {item.text}
      <i>↗</i>
    </span>
  </a>
);

export default async function Behance() {
  const posts = await getBehancePosts();
  return (
    <section className="beh" id="behance">
      <div className="beh-h">
        <h2>
          <span>{behance.titleGrey}</span>
          <br />
          {behance.title}
        </h2>
        <a href={links.behance} target="_blank" rel="noopener noreferrer">
          {behance.cta}
        </a>
      </div>
      <div className="bewrap">
        <div className="betrack">
          {posts.map((item) => (
            <Card key={item.href} item={item} />
          ))}
          {/* duplicated set keeps the marquee loop seamless */}
          <span className="bedup" aria-hidden="true" style={{ display: "contents" }}>
            {posts.map((item) => (
              <Card key={item.href} item={item} dup />
            ))}
          </span>
        </div>
      </div>
    </section>
  );
}
