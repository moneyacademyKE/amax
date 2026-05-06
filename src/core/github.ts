import type { Activity } from "./types";

export function parseGitHubEvents(events: any[]): Activity[] {
  return events
    .filter((event) => event.type === "PushEvent")
    .flatMap((event) => {
      const commits = event.payload.commits || [];
      return commits.map((commit: any) => ({
        id: commit.sha || `${event.id}-${Math.random()}`,
        source: "github",
        timestamp: new Date(event.created_at).getTime(),
        content: `Commit: ${commit.message}`,
        url: commit.url || `https://github.com/${event.repo.name}/commit/${commit.sha}`,
        metadata: {
          repo: event.repo.name,
          actor: event.actor.login,
          sha: commit.sha,
        },
      }));
    });
}
