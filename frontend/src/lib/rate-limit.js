import { HttpError } from './api-errors';
const buckets = globalThis.__academyRateLimits || (globalThis.__academyRateLimits = new Map());

// Per-process protection. Deploy behind a trusted proxy and shared limiter when scaling to multiple instances.
export function rateLimit(request, scope, maximum, windowMs) {
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const now = Date.now();
  if (buckets.size > 5000) for (const [key, value] of buckets) if (value.reset < now) buckets.delete(key);
  const key = `${scope}:${ip}`;
  const value = buckets.get(key);
  if (!value || value.reset < now) {
    buckets.set(key, {
      count: 1,
      reset: now + windowMs
    });
    return;
  }
  if (value.count >= maximum) throw new HttpError(429, 'Too many attempts. Please wait a few minutes and try again.');
  value.count += 1;
}
