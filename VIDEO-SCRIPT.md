# Video outline (3–5 minutes)

Record your own explanation after configuring a real server key. Keep .env and
provider account screens out of the recording.

1. Show the minimal home page: logo and one search field. Submit a query and
   show the separate /search URL.
2. Show the organic title/link/snippet list. Switch to page 2; demonstrate the
   page number in the address, refresh and browser Back. Explain that each page
   requests a real Google page through SerpApi, with start=0, 10, 20, etc.
   Availability varies by query. This pagination extends the initial
   first-page-only requirement at the user's request.
3. Export page 2 as JSON and compare query/page/results with the screen. Export
   reuses the received response.
4. Show src/app, pages, widgets, features, entities and shared. Explain the
   downward FSD dependency direction and public index.ts files.
5. Show a shared UI component with Tailwind classes. Larger components separate
   ui, model, helpers and hooks where needed; small components stay compact.
   Resize the browser to show the mobile layout and accessible search field.
6. Show features/search/hooks/use-search.ts, entities/search/api and the pure
   shared/lib helpers. Explain cancellation and safe validation of server
   responses.
7. Show server/search.mjs and server/lib/pagination.mjs: server-only key, Google
   offset, organic normalization and safe pagination metadata. Mention that
   provider links/credentials are never sent to the browser.
8. Run npm test live and show 22 server/model tests and 44 component/hook tests;
   then npm run build and npm run lint. Optionally show npm run test:coverage.
   Explain that deterministic tests do not consume provider quota and do not
   prove live account availability.
9. Show the README setup instructions and optional compose.yaml. Include only
   the public URL and video link actually created and verified. Do not claim a
   deployment or recording was done if it was not.

Suggested opening to adapt: “I built a small React and TypeScript search
application. Its home page contains only the logo and a search field. Results
have their own URL, and pagination requests separate Google pages through a
server-side SerpApi integration.”

Play back the video before submission and verify sharing access. This file is an
outline; no video was recorded.
