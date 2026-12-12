import { createServer } from 'node:http';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { createHandler } from './app.mjs';

export const createApp = (options) => {
  return createServer(createHandler(options));
};
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(resolve(process.argv[1])).href
) {
  const port = Number(process.env.PORT) || 3001;
  createApp().listen(port, '0.0.0.0', () =>
    console.log(`DenVik INIZIO server ready on port ${port}`),
  );
}
