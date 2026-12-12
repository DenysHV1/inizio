export const createRateLimiter = (limit = 20, duration = 60000) => {
  const windows = new Map();
  return (key, now = Date.now()) => {
    for (const [ip, window] of windows)
      if (now >= window.until) windows.delete(ip);
    const window = windows.get(key) || { count: 0, until: now + duration };
    windows.set(key, window);
    return ++window.count <= limit;
  };
};
