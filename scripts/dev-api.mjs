import { createHandler } from '../server/app.mjs';
// Serve the same API handler inside Vite, without a second process or proxy port.
export const devApiPlugin = (options) => {
  const handler = createHandler(options);
  return {
    name: 'inizio-api',
    configureServer: (server) => {
      server.middlewares.use((req, res, next) => {
        const path = req.url?.split('?')[0];
        if (path === '/api' || path?.startsWith('/api/')) {
          return handler(req, res);
        }
        next();
      });
    },
  };
};
