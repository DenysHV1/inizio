import { createServer } from 'vite';
import { devApiPlugin } from './dev-api.mjs';
const server = await createServer({ plugins: [devApiPlugin()] });
await server.listen();
server.printUrls();
if (!process.env.SERPAPI_API_KEY) {
  console.warn(
    [
      'Search needs SERPAPI_API_KEY in .env.',
      'Add it and restart npm run dev.',
      'The page and API are running; no demo results are used.',
    ].join(' '),
  );
}
let stopping = false;
const shutdown = async () => {
  if (stopping) return;
  stopping = true;
  await server.close();
  process.exit(0);
};
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
