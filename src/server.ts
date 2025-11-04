/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import express from 'express';
import cors from 'cors';
import type { CorsOptions } from 'cors';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import helmet from 'helmet';
import morgan from 'morgan';

/**
 * Custom modules
 */
import config from '@/config';
import expressRateLimit from '@/lib/express-rate-limit';
import { connectToDatabase, disconnectFromDatabase } from '@/lib/mongoose';
import { logger } from '@/lib/winston';
import AppError from '@/utils/AppError';
import { morganFormat, morganSkip, morganStream } from '@/lib/morgon';

/**
 * Middlewares
 */
import { errorHandler } from '@/middlewares/errorHandler';

/**
 * Router
 */
import v1Routes from '@/routes/v1';

/**
 * Global error capture for Node-level issues
 */
process.on('uncaughtException', (err) => {
  logger.error(`❌ Uncaught Exception: ${err.message}`, { stack: err.stack });
  process.exit(1);
});

process.on('unhandledRejection', (reason) => {
  logger.error(`❌ Unhandled Rejection: ${reason}`);
});

/**
 * Express app initial
 */
const app = express();

// Apply middleware
const corsOptions: CorsOptions = {
  origin(origin, callback) {
    if (config.NODE_ENV === 'development' || !origin) {
      callback(null, true);
    } else {
      callback(new Error(`CORS error: ${origin} not allowed`), false);
      logger.warn(`CORS error: ${origin} not allowed`);
    }
  },
};
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// Enable response compression to reduce payload size and improve performance
app.use(
  compression({
    threshold: 1024, // only compress responses larger than 1KB
  }),
);

// Use Helmet to enhance security by setting various HTTP headers
app.use(helmet());
// Apply rate limiting middleware to prevent excessive requests and enhance security
app.use(expressRateLimit());

app.use(morgan(morganFormat, { stream: morganStream, skip: morganSkip }));

// Health check
app.get('/health', (_req, res) => {
  res
    .status(200)
    .json({ status: 'ok', uptime: process.uptime(), timestamp: new Date() });
});

(async () => {
  try {
    await connectToDatabase();
    app.use('/api/v1', v1Routes);

    // Handle unknown routes
    app.use((req, _res, next) => {
      next(
        new AppError(
          `Cannot find ${req.originalUrl} on this server`,
          404,
          'NotFound',
        ),
      );
    });

    // Global error handler
    app.use(errorHandler);

    app.listen(config.PORT, () => {
      logger.info(`Server running at - http://localhost:${config.PORT}`);
    });
  } catch (error) {
    logger.error(`Failed to start the server : ${error}`);
    if (config.NODE_ENV === 'production') {
      process.exit(1);
    }
  }
})();

/**
 * Handles server shutdown gracefully by disconnecting from the server
 */

/**
 * Graceful shutdown
 */
const handleServerShutdown = async () => {
  try {
    await disconnectFromDatabase();
    logger.warn('⚠️  Server SHUTDOWN');
    process.exit(0);
  } catch (error) {
    logger.error(`Error during server shutdown: ${error}`);
  }
};

/**
 * Listens for termination signals (`SIGTERM` and `SIGINT`)
 * - `SIGTERM` is typically sent when stopping a process (e.g., `kill` command or container shutdown)
 * `SIGINT` is triggered when the user interrupts the process (e.g.,pressing `Ctrl + C`)
 */

process.on('SIGTERM', handleServerShutdown);
process.on('SIGINT', handleServerShutdown);
