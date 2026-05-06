import type { Activity } from "./types";

export function parseSocialPosts(posts: any[], platform: string): Activity[] {
  return posts.map((post) => ({
    id: post.id || Math.random().toString(36).substring(7),
    source: "social",
    timestamp: new Date(post.created_at).getTime(),
    content: post.text || post.content || "",
    url: post.url || "",
    metadata: {
      platform,
      author_id: post.author_id,
      ...post.metadata,
    },
  }));
}
