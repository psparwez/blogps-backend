/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */
import config from '@/config';
import { rateLimit } from 'express-rate-limit';

import type { RateLimitRequestHandler, Options } from 'express-rate-limit';
type RateLimitType = 'basic' | 'auth' | 'passReset';

const defaultLimitOpt: Partial<Options> = {
  windowMs: config.WINDOW_MS,
  legacyHeaders: false,
  standardHeaders: true,
  message: {
    error:
      'You have sent too many requests in a given amount of time. Please try again later.',
  },
};

const rateLimitOpt = new Map<RateLimitType, Partial<Options>>([
  ['basic', { ...defaultLimitOpt, limit: 100 }],
  ['auth', { ...defaultLimitOpt, limit: 10 }],
  ['passReset', { ...defaultLimitOpt, limit: 3 }],
]);

const expressRateLimit = (
  type: RateLimitType = 'basic',
): RateLimitRequestHandler => {
  const options = rateLimitOpt.get(type);

  if (!options) {
    throw new Error(
      `Rate limit configuration for type '${type}' is not defined.`,
    );
  }

  return rateLimit(options);
};

export default expressRateLimit;
