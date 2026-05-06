export type ActivitySource = 'github' | 'social' | 'rss';

export interface Activity {
  id: string;
  source: ActivitySource;
  timestamp: number; // Unix timestamp
  content: string;
  url: string;
  metadata: Record<string, any>;
}

export interface UserAccountability {
  userId: string;
  githubUsername?: string;
  twitterUsername?: string;
  rssFeedUrl?: string;
  streakCount: number;
  lastActiveTimestamp: number;
}

export interface SystemUpdate {
  activities: Activity[];
  updatedAccountability: UserAccountability;
}
