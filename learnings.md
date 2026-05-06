# Project Learnings: Accountability Agent (AA)

## 2026-05-06: Tech Stack Selection (Hono, Bun, SolidJS, Cloudflare)
- **Hono**: Chosen for its "Simple" routing and edge-native compatibility. Unlike Express, it doesn't complect the application logic with Node.js internal modules.
- **SolidJS**: Chosen for its fine-grained reactivity. It follows the "Simple" path by avoiding the Virtual DOM and its complex reconciliation algorithms.
- **Bun**: Used as the toolkit for its speed. It reduces the "gap" between writing code and seeing results.
- **Cloudflare Workers**: The "Imperative Shell" that handles global distribution and scaling.

## Lessons Learned
1. **De-complecting Data Tracking**: Monitoring multiple sources (GitHub, RSS, Social) should be treated as a stream of pure "Activity" data. The system should not care where the data came from once it's normalized.
2. **Edge Performance**: Deploying close to the user is essential for an accountability dashboard to feel "alive."
