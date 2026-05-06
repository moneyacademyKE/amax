CREATE TABLE IF NOT EXISTS accountability (
  user_id TEXT PRIMARY KEY,
  github_username TEXT,
  twitter_username TEXT,
  rss_feed_url TEXT,
  streak_count INTEGER DEFAULT 0,
  last_active_timestamp INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS activities (
  id TEXT PRIMARY KEY,
  user_id TEXT,
  source TEXT,
  timestamp INTEGER,
  content TEXT,
  url TEXT,
  metadata TEXT, -- JSON string
  FOREIGN KEY (user_id) REFERENCES accountability(user_id)
);
