# Architectural Patterns: Accountability Agent (AA)

## Pattern: Functional Core, Imperative Shell (Rich Hickey)
- **Core**: All logic for calculating streaks, parsing RSS feeds, and validating commits must be pure functions. These functions take data and return data, with no side effects.
- **Shell**: Cloudflare Workers and D1 act as the imperative shell. They handle I/O, database persistence, and network requests.

## Pattern: Fine-Grained Reactive Signals
- Use SolidJS signals to maintain a 1:1 mapping between state changes and DOM updates. Avoid large re-renders.

## Pattern: End-to-End Type Safety (Hono RPC)
- Use Hono's `hono/client` to share API types with the SolidJS frontend. This ensures that the frontend and backend are always in sync without manual interface declarations.

## Pattern: Event Normalization
- Normalize all external data (GitHub commits, RSS items, Social posts) into a common `Activity` schema:
  ```typescript
  interface Activity {
    id: string;
    source: 'github' | 'social' | 'rss';
    timestamp: number;
    content: string;
    metadata: Record<string, any>;
  }
  ```
