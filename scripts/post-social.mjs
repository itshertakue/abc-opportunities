// scripts/post-social.mjs
// Automatically shares newly synced ABC Opportunities posts (with page link)
// to any configured social channel: Telegram, Facebook Page, Discord, X (Twitter),
// or any Make.com / Zapier / Buffer webhook (SOCIAL_WEBHOOK_URL).

import crypto from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const NEW_POSTS_FILE = join(__dirname, ".new-posts.json");
const SITE_URL = process.env.SITE_URL || "https://abcopportunities.com";
const MAX_PER_RUN = 5;

function buildPostMessage(post) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const catTag = `#${post.categoryName.replace(/[^a-zA-Z0-9]/g, "")}`;
  const extraTags = (post.tags || [])
    .slice(0, 3)
    .map((t) => `#${t.replace(/[^a-zA-Z0-9]/g, "")}`)
    .filter((t) => t.length > 1);
  const hashtags = Array.from(
    new Set([catTag, ...extraTags, "#ABCOpportunities"])
  ).join(" ");

  const text = `${post.title}\n\n${post.excerpt}\n\nApply / Details: ${url}\n\n${hashtags}`;
  return { url, text, hashtags };
}

async function postToTelegram(post, msg) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) return;

  const res = await fetch(
    `https://api.telegram.org/bot${botToken}/sendMessage`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: msg.text,
        disable_web_page_preview: false,
      }),
    }
  );
  if (!res.ok) {
    console.warn(`Telegram failed (${res.status}): ${await res.text()}`);
  } else {
    console.log(`  Telegram posted: ${post.slug}`);
  }
}

async function postToFacebook(post, msg) {
  const pageId = process.env.FB_PAGE_ID;
  const accessToken = process.env.FB_PAGE_ACCESS_TOKEN;
  if (!pageId || !accessToken) return;

  const params = new URLSearchParams({
    message: `${post.title}\n\n${post.excerpt}\n\n${msg.hashtags}`,
    link: msg.url,
    access_token: accessToken,
  });

  const res = await fetch(
    `https://graph.facebook.com/v21.0/${pageId}/feed`,
    {
      method: "POST",
      body: params,
    }
  );
  if (!res.ok) {
    console.warn(`Facebook failed (${res.status}): ${await res.text()}`);
  } else {
    console.log(`  Facebook Page posted: ${post.slug}`);
  }
}

async function postToDiscord(post, msg) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) return;

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      content: `**${post.title}**\n${post.excerpt}\n${msg.url}`,
    }),
  });
  if (!res.ok) {
    console.warn(`Discord failed (${res.status}): ${await res.text()}`);
  } else {
    console.log(`  Discord posted: ${post.slug}`);
  }
}

function oauthPercentEncode(str) {
  return encodeURIComponent(str).replace(
    /[!'()*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`
  );
}

async function postToX(post, msg) {
  const apiKey = process.env.X_API_KEY;
  const apiSecret = process.env.X_API_SECRET;
  const accessToken = process.env.X_ACCESS_TOKEN;
  const accessSecret = process.env.X_ACCESS_SECRET;
  if (!apiKey || !apiSecret || !accessToken || !accessSecret) return;

  const endpoint = "https://api.twitter.com/2/tweets";
  const oauthParams = {
    oauth_consumer_key: apiKey,
    oauth_nonce: crypto.randomBytes(16).toString("hex"),
    oauth_signature_method: "HMAC-SHA1",
    oauth_timestamp: Math.floor(Date.now() / 1000).toString(),
    oauth_token: accessToken,
    oauth_version: "1.0",
  };

  const paramString = Object.keys(oauthParams)
    .sort()
    .map((k) => `${oauthPercentEncode(k)}=${oauthPercentEncode(oauthParams[k])}`)
    .join("&");

  const baseString = `POST&${oauthPercentEncode(endpoint)}&${oauthPercentEncode(
    paramString
  )}`;
  const signingKey = `${oauthPercentEncode(apiSecret)}&${oauthPercentEncode(
    accessSecret
  )}`;
  const signature = crypto
    .createHmac("sha1", signingKey)
    .update(baseString)
    .digest("base64");

  const authHeader =
    "OAuth " +
    Object.entries({ ...oauthParams, oauth_signature: signature })
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => `${oauthPercentEncode(k)}="${oauthPercentEncode(v)}"`)
      .join(", ");

  // Keep tweet within 280 chars (URL counts as 23 chars on X)
  const maxTitleLen = 210;
  const shortTitle =
    post.title.length > maxTitleLen
      ? post.title.slice(0, maxTitleLen - 1) + "…"
      : post.title;
  const tweetText = `${shortTitle}\n\n${msg.url}\n\n${msg.hashtags}`.slice(
    0,
    279
  );

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      Authorization: authHeader,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text: tweetText }),
  });

  if (!res.ok) {
    console.warn(`X/Twitter failed (${res.status}): ${await res.text()}`);
  } else {
    console.log(`  X/Twitter posted: ${post.slug}`);
  }
}

async function postToWebhook(post, msg) {
  const webhookUrl = process.env.SOCIAL_WEBHOOK_URL;
  if (!webhookUrl) return;

  const res = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: post.title,
      excerpt: post.excerpt,
      url: msg.url,
      category: post.categoryName,
      tags: post.tags,
      image: post.featuredImage,
      date: post.date,
      message: msg.text,
    }),
  });
  if (!res.ok) {
    console.warn(`Social webhook failed (${res.status}): ${await res.text()}`);
  } else {
    console.log(`  Social webhook sent: ${post.slug}`);
  }
}

async function main() {
  if (!existsSync(NEW_POSTS_FILE)) {
    console.log("No .new-posts.json file — skipping social posting.");
    return;
  }

  const raw = readFileSync(NEW_POSTS_FILE, "utf8").replace(/^\uFEFF/, "");
  const newPosts = JSON.parse(raw);
  if (!Array.isArray(newPosts) || newPosts.length === 0) {
    console.log("No new posts to share on social media.");
    return;
  }

  const hasAnyChannel = Boolean(
    (process.env.TELEGRAM_BOT_TOKEN && process.env.TELEGRAM_CHAT_ID) ||
      (process.env.FB_PAGE_ID && process.env.FB_PAGE_ACCESS_TOKEN) ||
      process.env.DISCORD_WEBHOOK_URL ||
      (process.env.X_API_KEY &&
        process.env.X_API_SECRET &&
        process.env.X_ACCESS_TOKEN &&
        process.env.X_ACCESS_SECRET) ||
      process.env.SOCIAL_WEBHOOK_URL
  );

  if (!hasAnyChannel) {
    console.log(
      "No social media secrets configured yet — skipping social auto-post."
    );
    return;
  }

  const batch = newPosts.slice(0, MAX_PER_RUN).reverse();
  console.log(`Sharing ${batch.length} new post(s) to configured social channels...`);

  for (const post of batch) {
    const msg = buildPostMessage(post);
    await Promise.allSettled([
      postToTelegram(post, msg),
      postToFacebook(post, msg),
      postToDiscord(post, msg),
      postToX(post, msg),
      postToWebhook(post, msg),
    ]);
  }
}

main().catch((err) => {
  console.warn("Social posting error (non-fatal):", err);
});
