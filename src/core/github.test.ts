import { describe, it, expect } from "bun:test";
import { parseGitHubEvents } from "./github";

describe("GitHub Event Parser (Functional Core)", () => {
  it("should parse GitHub PushEvents into Activity objects", () => {
    const events = [
      {
        id: "123",
        type: "PushEvent",
        actor: { login: "moe" },
        repo: { name: "amax" },
        payload: {
          commits: [
            { message: "feat: add rss parser", url: "https://github.com/..." }
          ]
        },
        created_at: "2026-05-06T20:00:00Z"
      }
    ];
    const activities = parseGitHubEvents(events);
    expect(activities).toHaveLength(1);
    expect(activities[0].source).toBe("github");
    expect(activities[0].content).toContain("feat: add rss parser");
    expect(activities[0].metadata.repo).toBe("amax");
  });

  it("should return empty array for unsupported events", () => {
    const events = [{ type: "WatchEvent" }];
    const activities = parseGitHubEvents(events);
    expect(activities).toHaveLength(0);
  });
});
