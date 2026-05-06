import { Hono } from "hono";
import { parseRSS } from "./core/rss";
import { parseGitHubEvents } from "./core/github";
import { parseSocialPosts } from "./core/social";
import { calculateStreak } from "./core/streaks";
import type { Activity } from "./core/types";

type Bindings = {
  accountability_db: D1Database;
};

const api = new Hono<{ Bindings: Bindings }>();

api.get("/activities/:userId", async (c) => {
  const userId = c.req.param("userId");
  const { results } = await c.env.accountability_db
    .prepare("SELECT * FROM activities WHERE user_id = ? ORDER BY timestamp DESC")
    .bind(userId)
    .all<any>();
  
  const activities = results.map(row => ({
    ...row,
    metadata: typeof row.metadata === 'string' ? JSON.parse(row.metadata) : row.metadata
  }));

  const streak = calculateStreak(activities);
  
  return c.json({ activities, streak });
});

// Seed route for development
api.get("/seed/:userId", async (c) => {
  const userId = c.req.param("userId");
  await c.env.accountability_db
    .prepare("INSERT OR REPLACE INTO accountability (user_id, github_username, rss_feed_url) VALUES (?, ?, ?)")
    .bind(userId, "moe", "https://news.ycombinator.com/rss")
    .run();
  return c.json({ success: true, message: `User ${userId} seeded.` });
});

api.post("/sync/:userId", async (c) => {
  const userId = c.req.param("userId");
  
  // Get user config from DB
  const user = await c.env.accountability_db
    .prepare("SELECT * FROM accountability WHERE user_id = ?")
    .bind(userId)
    .first<any>();

  if (!user) return c.json({ error: "User not found" }, 404);

  const activities: Activity[] = [];

  // 1. Sync RSS
  if (user.rss_feed_url) {
    try {
      const res = await fetch(user.rss_feed_url);
      if (res.ok) {
        const xml = await res.text();
        activities.push(...parseRSS(xml));
      }
    } catch (e) {
      console.error("RSS fetch failed", e);
    }
  }

  // 2. Sync GitHub (Mocked for now or use real fetch if username exists)
  if (user.github_username) {
    // In production, use GitHub API with auth
    // const res = await fetch(`https://api.github.com/users/${user.github_username}/events`);
    // activities.push(...parseGitHubEvents(await res.json()));
  }

  // Save new activities to DB
  for (const activity of activities) {
    await c.env.accountability_db
      .prepare(
        "INSERT OR REPLACE INTO activities (id, user_id, source, timestamp, content, url, metadata) VALUES (?, ?, ?, ?, ?, ?, ?)"
      )
      .bind(
        activity.id,
        userId,
        activity.source,
        activity.timestamp,
        activity.content,
        activity.url,
        JSON.stringify(activity.metadata)
      )
      .run();
  }

  return c.json({ success: true, count: activities.length });
});

export type ApiType = typeof api;
export default api;
