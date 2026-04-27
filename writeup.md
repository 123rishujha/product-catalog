**Tools & Technologies Used**

- **React + Vite** — component-based architecture with fast dev/build tooling
- **React Router v6** — client-side navigation across Home, Category, and Item Detail pages
- **Material UI** — responsive layout system (Grid, Breakpoints), pre-built components styled with a custom dark theme
- **Claude** — Used claude for UI enhancement

**Approach & Implementation**
The core idea was to keep the data layer completely dynamic — no hardcoded categories or properties anywhere in the UI. The app derives all categories from the JSON itself, and the Item Detail page simply iterates over `itemprops[]` to render specs, making it scale to any new category or property without code changes.

Navigation is handled via React Router. The UI is segregated into three views: a Home page with category sections and live search, a Category page showing all items under a filter, and an Item Detail page with a full-bleed hero image, specs table, and related items.

**Time Taken**
Approximately 3–4 hours — including UI design decisions, component architecture, routing setup, and responsiveness across mobile, tablet, and desktop.
