import { describe, it, expect } from "bun:test";
import { parseRSS } from "./rss";

describe("RSS Parser (Functional Core)", () => {
  it("should parse a valid RSS xml string into Activity objects", () => {
    const xml = `
      <rss version="2.0">
        <channel>
          <title>My Blog</title>
          <item>
            <title>New Post</title>
            <link>https://example.com/post1</link>
            <pubDate>Wed, 06 May 2026 20:00:00 GMT</pubDate>
            <description>A new post about coding.</description>
          </item>
        </channel>
      </rss>
    `;
    const activities = parseRSS(xml);
    expect(activities).toHaveLength(1);
    expect(activities[0].source).toBe("rss");
    expect(activities[0].content).toBe("New Post");
    expect(activities[0].url).toBe("https://example.com/post1");
  });

  it("should return an empty array for invalid xml", () => {
    const xml = "invalid xml";
    const activities = parseRSS(xml);
    expect(activities).toHaveLength(0);
  });
});
