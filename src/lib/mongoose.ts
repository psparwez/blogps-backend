/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import mongoose from 'mongoose';
import { setTimeout } from 'timers/promises';

/**
 * Types
 */
import type { ConnectOptions } from 'mongoose';

/**
 * Custom modules
 */
import config from '@/config';
import { logger } from '@/lib/winston';

/**
 * Client option
 */
const clientOptions: ConnectOptions = {
  dbName: 'blog-db',
  appName: 'Blog API',
  serverApi: {
    version: '1',
    strict: true,
    deprecationErrors: true,
  },
  // maxPoolSize: 20,
  // minPoolSize: 5,
  // connectTimeoutMS: 10000, // 10 seconds
  // socketTimeoutMS: 45000, // 45 seconds
  // retryWrites: true,
  // tls: config.NODE_ENV === 'production', // enforce TLS in production
  // autoIndex: config.NODE_ENV !== 'production', // disable auto index in prod
};

export const connectToDatabase = async (
  retries = 3,
  delayMs = 3000,
): Promise<void> => {
  if (!config.MONGO_URI) {
    throw new Error('MongoDB URI is not defiend in the configuration');
  }

  if (mongoose.connection.readyState === 1) {
    logger.info('Already connected to MongoDB');
    return;
  }

  try {
    await mongoose.connect(config.MONGO_URI, clientOptions);
    logger.info(`Connected to the database successfully`, {
      uri: config.MONGO_URI,
      options: clientOptions,
    });
  } catch (error) {
    logger.error(`Error connecting to MongoDB: ${error}`);
    throw error instanceof Error ? error : new Error(String(error));
  }

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await mongoose.connect(config.MONGO_URI, clientOptions);
      logger.info('Connected to MongoDB successfully', {
        uri: config.MONGO_URI,
        options: {
          ...clientOptions,
          tls: clientOptions.tls ? 'enabled' : 'disabled',
        },
      });

      // Connection event listeners
      mongoose.connection.on('disconnected', () => {
        logger.warn('MongoDB disconnected');
      });

      mongoose.connection.on('reconnectFailed', () => {
        logger.error('MongoDB reconnect failed');
      });

      mongoose.connection.on('error', (err) => {
        logger.error(`MongoDB connection error: ${err}`);
      });

      return;
    } catch (error) {
      logger.error(`MongoDB connection attempt ${attempt} failed: ${error}`);
      if (attempt < retries) {
        logger.info(`Retrying in ${delayMs / 1000}s...`);
        await setTimeout(delayMs);
      } else {
        throw error instanceof Error ? error : new Error(String(error));
      }
    }
  }
};

export const disconnectFromDatabase = async (): Promise<void> => {
  if (mongoose.connection.readyState === 0) {
    logger.info('MongoDB already disconnected');
    return;
  }

  try {
    logger.info('Disconnecting from MongoDB...');
    await mongoose.disconnect();
    logger.info(`Disconnected from MongoDB successfully`, {
      uri: config.MONGO_URI,
      options: clientOptions,
    });
  } catch (error) {
    logger.error(`Error disconnecting from MongoDB: ${error}`);
    throw error instanceof Error ? error : new Error(String(error));
  }
};
