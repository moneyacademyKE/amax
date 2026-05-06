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
  const [activities] = createResource(userId, fetchActivities);

  return (
    <div class="container">
      <header>
        <h1>Accountability Agent</h1>
        <p>Tracking progress for {userId()}</p>
      </header>
      
      <main>
        <section class="activity-feed">
          <h2>Activity Feed</h2>
          <For each={activities()} fallback={<p>Loading...</p>}>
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
      `}</style>
    </div>
  );
}

export default App;
