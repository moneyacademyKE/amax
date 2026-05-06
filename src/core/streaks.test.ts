import { describe, it, expect } from "bun:test";
import { calculateStreak } from "./streaks";
import type { Activity } from "./types";

describe("Streak Calculator (Functional Core)", () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const oneDayMs = 24 * 60 * 60 * 1000;

  const mockActivity = (daysAgo: number): Activity => ({
    id: `act_${daysAgo}`,
    source: "github",
    timestamp: today.getTime() - (daysAgo * oneDayMs) + 1000, // Add some offset to stay within the day
    content: "test",
    url: "",
    metadata: {}
  });

  it("should return 0 for no activities", () => {
    expect(calculateStreak([])).toBe(0);
  });

  it("should return 1 for activity today only", () => {
    const activities = [mockActivity(0)];
    expect(calculateStreak(activities)).toBe(1);
  });

  it("should return 2 for activities today and yesterday", () => {
    const activities = [mockActivity(0), mockActivity(1)];
    expect(calculateStreak(activities)).toBe(2);
  });

  it("should handle multiple activities on the same day", () => {
    const activities = [mockActivity(0), mockActivity(0), mockActivity(1)];
    expect(calculateStreak(activities)).toBe(2);
  });

  it("should break streak if a day is missed", () => {
    const activities = [mockActivity(0), mockActivity(2)]; // Missed yesterday (1 day ago)
    expect(calculateStreak(activities)).toBe(1);
  });

  it("should return 1 if only yesterday was active but not today", () => {
    // Note: Depends on definition. Usually streak includes yesterday as valid.
    const activities = [mockActivity(1)];
    expect(calculateStreak(activities)).toBe(1);
  });

  it("should return 0 if last activity was 2 days ago", () => {
    const activities = [mockActivity(2)];
    expect(calculateStreak(activities)).toBe(0);
  });
});
