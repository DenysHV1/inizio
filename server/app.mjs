import { validatePage } from './lib/pagination.mjs';
import { resolve } from 'node:path';
import { searchGoogle } from './search.mjs';
import { SearchError } from './lib/search-results.mjs';
import { createRateLimiter } from './lib/rate-limit.mjs';
import { sendJson, setSecurityHeaders, serveStatic } from './lib/http.mjs';
export const createHandler = ({
  search = searchGoogle,
  dist = resolve('dist'),
  rateLimit = 20,
} = {}) => {
  const isAllowed = createRateLimiter(rateLimit);
  return async (req, res) => {
    setSecurityHeaders(res);
    try {
      const url = new URL(req.url, 'http://localhost');
      if (req.method !== 'GET')
        return sendJson(res, 405, { error: 'Method not allowed.' });
      if (url.pathname === '/api/health')
        return sendJson(res, 200, { status: 'ok' });
      if (url.pathname === '/api/search') {
        if (!isAllowed(req.socket.remoteAddress)) {
          res.setHeader('Retry-After', '60');
          return sendJson(res, 429, {
            error: 'Too many searches. Please wait a minute.',
          });
        }
        const queries = url.searchParams.getAll('q');
        if (queries.length !== 1)
          throw new SearchError('Provide exactly one search query.', 400);
        const pageValues = url.searchParams.getAll('page');
        if (pageValues.length > 1)
          throw new SearchError('Provide exactly one page number.', 400);
        const page = validatePage(pageValues[0] ?? 1);
        return sendJson(res, 200, await search(queries[0], { page }));
      }
      if (url.pathname === '/api' || url.pathname.startsWith('/api/'))
        return sendJson(res, 404, { error: 'Not found.' });
      await serveStatic(
        res,
        url.pathname,
        dist,
        req.headers?.accept?.includes('text/html'),
      );
    } catch (error) {
      if (error instanceof URIError)
        return sendJson(res, 400, { error: 'Invalid request path.' });
      if (error instanceof SearchError)
        return sendJson(res, error.status, { error: error.message });
      if (['ENOENT', 'EISDIR', 'ENOTDIR'].includes(error.code))
        return sendJson(res, 404, { error: 'Not found.' });
      return sendJson(res, 500, { error: 'Unable to complete request.' });
    }
  };
};
