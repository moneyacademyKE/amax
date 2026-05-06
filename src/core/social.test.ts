import { describe, it, expect } from "bun:test";
import { parseSocialPosts } from "./social";

describe("Social Media Parser (Functional Core)", () => {
  it("should parse social posts into Activity objects", () => {
    const posts = [
      {
        id: "post_1",
        text: "Just launched my new project! #buildinpublic",
        created_at: "2026-05-06T20:00:00Z",
        author_id: "moe_user"
      }
    ];
    const activities = parseSocialPosts(posts, "twitter");
    expect(activities).toHaveLength(1);
    expect(activities[0].source).toBe("social");
    expect(activities[0].content).toContain("Just launched");
    expect(activities[0].metadata.platform).toBe("twitter");
  });
});
