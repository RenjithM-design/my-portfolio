import { behance } from "./data";

// Reads the latest Behance posts from the profile's RSS feed (server only).
// Title, text, cover image and order all come from Behance, so any change there
// (new post, new cover, renamed or deleted post) shows up on the site by itself.
// The saved list in data.js is only used when the feed can't be reached.

const UA = "Mozilla/5.0 (compatible; portfolio-site)";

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

const KEEP_CASE = { webflow: "Webflow", figma: "Figma", framer: "Framer" };

// "VoltsFlow – Electrician Webflow Template" -> ["VoltsFlow", "Electrician Webflow template"]
// (Behance's feed turns the dash into "?", so split on that too)
const splitTitle = (full) => {
  const m = full.match(/^(.+?)\s+[?–—|:-]\s+(.+)$/);
  if (!m) return [full, "Behance project"];
  const text = m[2]
    .replace(/\s*case study$/i, "")
    .toLowerCase()
    .replace(/\b(webflow|figma|framer|ui\/ux|ux\/ui|ui|ux|saas|b2b|ai)\b/g, (w) => KEEP_CASE[w] || w.toUpperCase())
    .trim();
  return [m[1].trim(), text.charAt(0).toUpperCase() + text.slice(1)];
};

// The feed gives a 404px cover. Use Behance's 808px copy when it exists
// (it can take a little while to appear after a new post).
const sharpCover = async (small) => {
  const big = small.replace("/projects/404/", "/projects/808/");
  if (big === small) return small;
  try {
    const res = await fetch(big, {
      method: "HEAD",
      headers: { "User-Agent": UA },
      next: { revalidate: behance.refreshSeconds },
      signal: AbortSignal.timeout(5000),
    });
    return res.ok ? big : small;
  } catch {
    return small;
  }
};

export async function getBehancePosts() {
  try {
    const res = await fetch(behance.feed, {
      headers: { "User-Agent": UA, Accept: "application/rss+xml" },
      next: { revalidate: behance.refreshSeconds },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Behance feed ${res.status}`);
    const xml = await res.text();
    const posts = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)]
      .map(([, item]) => {
        const href = tag(item, "link");
        const image = tag(item, "description").match(/<img[^>]+src=['"]([^'"]+)['"]/)?.[1];
        if (!/\/gallery\/\d+/.test(href) || !image) return null;
        const [title, text] = splitTitle(tag(item, "title"));
        return { title, text, image, href };
      })
      .filter(Boolean)
      .slice(0, behance.max);
    if (!posts.length) throw new Error("Behance feed had no posts");
    return Promise.all(posts.map(async (p) => ({ ...p, image: await sharpCover(p.image) })));
  } catch (err) {
    console.error("Behance feed unavailable, showing saved posts:", err.message);
    return behance.items;
  }
}
