import { createSignal, createResource, For } from "solid-js";
import { client } from "./lib/api";

const fetchActivities = async (userId: string) => {
  const res = await client.activities[":userId"].$get({
    param: { userId },
  });
  return res.json();
};

function App() {
  const [userId] = createSignal("moe_123");
  const [data, { refetch }] = createResource(userId, fetchActivities);

  const handleSync = async () => {
    await client.sync[":userId"].$post({
      param: { userId: userId() },
    });
    refetch();
  };

  return (
    <div class="container">
      <header>
        <h1>Accountability Agent</h1>
        <div class="stats">
          <div class="stat-card">
            <span class="stat-label">Current Streak</span>
            <span class="stat-value">{data()?.streak || 0} Days</span>
          </div>
        </div>
        <p>Tracking progress for {userId()}</p>
        <button onClick={handleSync} class="sync-btn">Sync Now</button>
      </header>
      
      <main>
        <section class="activity-feed">
          <h2>Activity Feed</h2>
          <For each={data()?.activities} fallback={<p class="empty-state">No activities found. Click "Sync Now" to find your latest progress!</p>}>
            {(activity) => (
              <div class="activity-card">
                <span class={`badge ${activity.source}`}>{activity.source}</span>
                <p>{activity.content}</p>
                <time>{new Date(activity.timestamp).toLocaleString()}</time>
              </div>
            )}
          </For>
        </section>
      </main>

      <style>{`
        body {
          margin: 0;
          font-family: 'Inter', system-ui, sans-serif;
          background: #0f172a;
          color: #f8fafc;
        }
        .container {
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem;
        }
        header {
          text-align: center;
          margin-bottom: 3rem;
        }
        .stats {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }
        .stat-card {
          background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
          padding: 1rem 2rem;
          border-radius: 1rem;
          border: 1px solid #334155;
          display: flex;
          flex-direction: column;
          align-items: center;
        }
        .stat-label {
          font-size: 0.875rem;
          color: #94a3b8;
          text-transform: uppercase;
        }
        .stat-value {
          font-size: 2rem;
          font-weight: bold;
          color: #38bdf8;
        }
        .sync-btn {
          background: #38bdf8;
          color: #0f172a;
          border: none;
          padding: 0.75rem 1.5rem;
          border-radius: 0.5rem;
          font-weight: bold;
          cursor: pointer;
          transition: background 0.2s;
          margin-top: 1rem;
        }
        .sync-btn:hover {
          background: #0ea5e9;
        }
        h1 {
          font-size: 3rem;
          background: linear-gradient(to right, #38bdf8, #818cf8);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        .activity-card {
          background: #1e293b;
          padding: 1.5rem;
          border-radius: 1rem;
          margin-bottom: 1rem;
          border: 1px solid #334155;
          transition: transform 0.2s;
        }
        .activity-card:hover {
          transform: translateY(-4px);
          border-color: #38bdf8;
        }
        .badge {
          font-size: 0.75rem;
          padding: 0.25rem 0.5rem;
          border-radius: 9999px;
          text-transform: uppercase;
          font-weight: bold;
          margin-bottom: 0.5rem;
          display: inline-block;
        }
        .github { background: #24292e; color: white; }
        .rss { background: #f26522; color: white; }
        .social { background: #1da1f2; color: white; }
        time {
          font-size: 0.875rem;
          color: #94a3b8;
        }
        .empty-state {
          text-align: center;
          padding: 3rem;
          background: #1e293b;
          border-radius: 1rem;
          border: 1px dashed #334155;
          color: #94a3b8;
        }
      `}</style>
    </div>
  );
}

export default App;
