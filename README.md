# DenVik INIZIO

A minimal app for searching Google without ads. View organic results on a
separate page, browse more pages and download the current results as JSON. Built
with React, TypeScript, Tailwind CSS and a Node.js server using SerpApi.

## Run locally

Requires **Node.js 24.12+ (24.x)** and **npm**. You can install Node.js from
[the official website](https://nodejs.org/en/download).

1. Download and extract the source ZIP. Open a terminal in the extracted folder
   containing `package.json`.

2. Install dependencies once:

   ```bash
   npm ci
   ```

3. Get a SerpApi key: [create an account](https://serpapi.com/users/sign_up),
   then sign in and copy your key from the
   [API Key page](https://serpapi.com/manage-api-key).

4. Create a file named **`.env`** next to `package.json` (not `.env.txt`). You
   can copy `.env.example` and rename the copy. Add your key:

   ```dotenv
   SERPAPI_API_KEY=your_serpapi_key_here
   ```

   Replace `your_serpapi_key_here` with your actual key. Keep `.env` private; do
   not include it in Git or the source ZIP.

5. Start the project:

   ```bash
   npm run dev
   ```

   Open the **Local** address printed in the terminal, usually
   [http://localhost:5173](http://localhost:5173). One command starts both the
   page and the API; no second terminal is needed. Press **Ctrl+C** to stop.
   After changing `.env`, restart the project.

## Use the app

Enter a query and press **Enter** or the search button. Results open on a
separate page. Use the page numbers to browse, or **JSON ↓** to save the current
page to your computer. Real searches require an active SerpApi key with
available quota.

## Checks

```bash
npm test
npm run build
```

Tests cover the server, components and search logic without using your API
quota. Run `npm run test:coverage` for the component and hook coverage report.
Tests are kept in dedicated `tests/` folders.
