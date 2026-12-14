/**
 * Minimal in-memory rate limiter for public form endpoints.
 * Suitable for a single server instance; use a shared store (e.g. Redis)
 * if the API is ever scaled horizontally.
 */
const clientKey = (req) => {
  const forwarded = req.headers['x-forwarded-for'];
  const first = Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0];
  return (first || req.ip || req.socket?.remoteAddress || 'unknown').trim();
};

export const rateLimit = ({ windowMs = 15 * 60 * 1000, max = 5, message = 'Too many requests. Please try again later.' } = {}) => {
  const hits = new Map();

  // Periodically drop expired entries so memory stays bounded
  setInterval(() => {
    const now = Date.now();
    for (const [key, entry] of hits) if (entry.resetAt <= now) hits.delete(key);
  }, windowMs).unref();

  return (req, res, next) => {
    const now = Date.now();
    const key = clientKey(req);
    const entry = hits.get(key);

    if (!entry || entry.resetAt <= now) {
      hits.set(key, { count: 1, resetAt: now + windowMs });
      return next();
    }
    entry.count += 1;
    if (entry.count > max) {
      res.set('Retry-After', String(Math.ceil((entry.resetAt - now) / 1000)));
      return res.status(429).json({ success: false, message });
    }
    return next();
  };
};
