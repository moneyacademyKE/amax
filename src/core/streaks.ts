import type { Activity } from "./types";

export function calculateStreak(activities: Activity[]): number {
  if (activities.length === 0) return 0;

  // Normalize timestamps to unique dates (YYYY-MM-DD)
  const activeDates = new Set(
    activities.map((a) => {
      const d = new Date(a.timestamp);
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
        d.getDate()
      ).padStart(2, "0")}`;
    })
  );

  const sortedDates = Array.from(activeDates).sort().reverse();
  
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(
    today.getDate()
  ).padStart(2, "0")}`;

  const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000);
  const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(
    yesterday.getDate()
  ).padStart(2, "0")}`;

  // If no activity today OR yesterday, the streak is over (0)
  // Except if the most recent activity is yesterday, then the streak is still alive (count including yesterday)
  if (!activeDates.has(todayStr) && !activeDates.has(yesterdayStr)) {
    return 0;
  }

  let streak = 0;
  let currentDate = activeDates.has(todayStr) ? today : yesterday;
  
  while (true) {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(
      currentDate.getDate()
    ).padStart(2, "0")}`;
    
    if (activeDates.has(dateStr)) {
      streak++;
      currentDate = new Date(currentDate.getTime() - 24 * 60 * 60 * 1000);
    } else {
      break;
    }
  }

  return streak;
}
