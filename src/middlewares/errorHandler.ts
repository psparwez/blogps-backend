/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

import type { Request, Response, NextFunction } from 'express';
import AppError from '@/utils/AppError';
import { logger } from '@/lib/winston';

interface ErrorResponse {
  success: boolean;
  code: string;
  message: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  errors?: any[];
  data?: unknown;
  stack?: string;
  path?: string;
  method?: string;
}

export function errorHandler(
  err: unknown,
  req: Request,
  res: Response,
  _next: NextFunction,
): void {
  let error: AppError;

  if (err instanceof AppError) {
    error = err;
  } else if (err instanceof Error) {
    error = new AppError(err.message, 500, 'ServerError');
  } else if (typeof err === 'string') {
    error = new AppError(err, 500, 'ServerError');
  } else {
    error = new AppError('Internal server error', 500, 'ServerError');
  }

  const env = process.env.NODE_ENV || 'development';
  const statusCode = error.statusCode || 500;

  const response: ErrorResponse = {
    success: false,
    code: error.code || 'ServerError',
    message:
      env === 'production' && !error.isOperational
        ? 'Internal server error'
        : error.message,
    errors: error.errors?.length ? error.errors : undefined,
    data: error.data ?? undefined,
    path: req.originalUrl,
    method: req.method,
    stack: env !== 'production' ? error.stack : undefined,
  };

  logger.error('Error caught by middleware', {
    code: error.code,
    message: error.message,
    statusCode,
    path: req.originalUrl,
    method: req.method,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    userId: (req as any).userId || 'anonymous',
    stack: error.stack,
    errors: error.errors,
  });

  res.status(statusCode).json(response);
}
