// scripts/sync-posts.mjs
// ABC Opportunities – Post Sync Script
// Runs in GitHub Actions (or locally with: node scripts/sync-posts.mjs)
// Fetches new posts from applynow.co.zw and merges into ABC Opportunities posts.json

import { readFileSync, writeFileSync, existsSync } from "fs";
import { fileURLToPath } from "url";
import { join, dirname } from "path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const POSTS_FILE = join(__dirname, "../src/data/posts.json");
const NEW_POSTS_FILE = join(__dirname, ".new-posts.json");
const API_BASE = process.env.APPLYNOW_API || "https://applynow.co.zw/wp-json/wp/v2";
const MAX_POSTS = 1000;

const CAT_MAP = {
  7:   { slug: "remote",         name: "Remote" },
  3:   { slug: "zimbabwe",       name: "Zimbabwe" },
  9:   { slug: "fellowships",    name: "Fellowships" },
  10:  { slug: "careerhack",     name: "CareerHack" },
  100: { slug: "consultancies",  name: "Consultancies" },
  102: { slug: "internships",    name: "Internships" },
  101: { slug: "online-courses", name: "Online Courses" },
};

function decodeHtml(str) {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#8211;/g, "–")
    .replace(/&#8212;/g, "—")
    .replace(/&#8216;/g, "'")
    .replace(/&#8217;/g, "'")
    .replace(/&#8220;/g, "\u201C")
    .replace(/&#8221;/g, "\u201D")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function mapPost(p) {
  const catId = p.categories?.find((id) => CAT_MAP[id]) ?? 7;
  const cat = CAT_MAP[catId] ?? CAT_MAP[7];

  const allCats = (p.categories ?? [])
    .filter((id) => CAT_MAP[id])
    .map((id) => CAT_MAP[id].slug);

  const tags = (p._embedded?.["wp:term"] ?? [])
    .flat()
    .filter((t) => t.taxonomy === "post_tag" && t.slug)
    .map((t) => t.slug);

  const img =
    p._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? null;

  const title = decodeHtml(p.title?.rendered ?? "");

  const rawExcerpt = (p.excerpt?.rendered ?? "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  let excerpt = decodeHtml(rawExcerpt);
  if (excerpt.length > 180) excerpt = excerpt.slice(0, 177).trimEnd() + "...";

  return {
    id: p.id,
    slug: p.slug,
    title,
    excerpt,
    content: p.content?.rendered ?? "",
    date: p.date,
    categorySlug: cat.slug,
    categoryName: cat.name,
    categories: allCats,
    tags,
    featuredImage: img,
    sourceUrl: p.link,
  };
}

async function fetchPage(page) {
  const url = `${API_BASE}/posts?per_page=24&page=${page}&_embed&orderby=date&order=desc`;
  const res = await fetch(url, { headers: { "User-Agent": "ABCOpportunities/1.0 (+https://abcopportunities.com)" } });
  if (!res.ok) {
    if (res.status === 400) return []; // past last page
    throw new Error(`API error ${res.status} on page ${page}`);
  }
  return res.json();
}

async function main() {
  // Load existing posts
  let existing = [];
  if (existsSync(POSTS_FILE)) {
    const raw = readFileSync(POSTS_FILE, "utf8").replace(/^\uFEFF/, "");
    existing = JSON.parse(raw);
  }
  const existingSlugs = new Set(existing.map((p) => p.slug));
  console.log(`Loaded ${existing.length} existing posts.`);

  // Fetch new posts (check last 2 pages = 48 posts)
  const newPosts = [];
  for (let page = 1; page <= 2; page++) {
    console.log(`Fetching page ${page}...`);
    let items;
    try {
      items = await fetchPage(page);
    } catch (err) {
      console.warn(`  Skipping page ${page}: ${err.message}`);
      break;
    }
    if (!items.length) break;

    for (const p of items) {
      if (!existingSlugs.has(p.slug)) {
        const mapped = mapPost(p);
        newPosts.push(mapped);
        console.log(`  NEW [${mapped.categoryName}]: ${mapped.title}`);
      }
    }
  }

  if (newPosts.length === 0) {
    writeFileSync(NEW_POSTS_FILE, "[]", "utf8");
    console.log("No new posts. Nothing to update.");
    return;
  }

  console.log(`\n${newPosts.length} new post(s) found.`);

  // Save newly added posts for downstream social-media sharing
  writeFileSync(NEW_POSTS_FILE, JSON.stringify(newPosts, null, 2), "utf8");

  // Merge, sort newest first, cap at MAX_POSTS
  const merged = [...newPosts, ...existing]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, MAX_POSTS);

  writeFileSync(POSTS_FILE, JSON.stringify(merged, null, 2), "utf8");
  console.log(`Saved ${merged.length} posts to ABC Opportunities posts.json ✅`);
}

main().catch((err) => {
  console.error("Sync failed:", err);
  process.exit(1);
});
