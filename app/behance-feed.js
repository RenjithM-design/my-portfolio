import { behance } from "./data";

// Reads the latest Behance posts from the profile's RSS feed (server only).
// Known posts keep their curated text and local image; new ones are built from the feed.
// Falls back to the curated list if the feed fails.

const galleryId = (url) => url.match(/\/gallery\/(\d+)/)?.[1];

const decode = (s) =>
  s
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .trim();

const tag = (xml, name) => {
  const m = xml.match(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`));
  return m ? decode(m[1]) : "";
};

// "VoltsFlow – Electrician Webflow Template" -> ["VoltsFlow", "Electrician Webflow template"]
// (Behance's feed turns the dash into "?", so split on that too)
const splitTitle = (full) => {
  const m = full.match(/^(.+?)\s+[?–—|:-]\s+(.+)$/);
  if (!m) return [full, "Behance project"];
  const text = m[2].replace(/\s*case study$/i, "").trim();
  return [m[1].trim(), text.charAt(0).toUpperCase() + text.slice(1).toLowerCase().replace(/\b(webflow|figma|framer|ui\/ux|ux\/ui|ui|ux|saas|b2b|ai)\b/g, (w) => (w === "webflow" ? "Webflow" : w === "figma" ? "Figma" : w === "framer" ? "Framer" : w.toUpperCase()))];
};

export async function getBehancePosts() {
  const curated = new Map(behance.items.map((it) => [galleryId(it.href), it]));
  try {
    const res = await fetch(behance.feed, {
      headers: { "User-Agent": "Mozilla/5.0 (compatible; portfolio-site)", Accept: "application/rss+xml" },
      next: { revalidate: behance.refreshSeconds },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Behance feed ${res.status}`);
    const xml = await res.text();
    const fromFeed = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map(([, item]) => {
        const href = tag(item, "link");
        const id = galleryId(href);
        if (!id) return null;
        if (curated.has(id)) return curated.get(id);
        const image = tag(item, "description").match(/<img[^>]+src=['"]([^'"]+)['"]/)?.[1];
        if (!image) return null;
        const [title, text] = splitTitle(tag(item, "title"));
        return { title, text, image, href };
      })
      .filter(Boolean);
    if (!fromFeed.length) throw new Error("Behance feed had no posts");
    // older curated posts that have dropped off the feed stay after the new ones
    const seen = new Set(fromFeed.map((it) => galleryId(it.href)));
    const rest = behance.items.filter((it) => !seen.has(galleryId(it.href)));
    return [...fromFeed, ...rest].slice(0, behance.max);
  } catch (err) {
    console.error("Behance feed unavailable, showing saved posts:", err.message);
    return behance.items;
  }
}
