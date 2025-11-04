/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import winston from 'winston';
import 'winston-daily-rotate-file';
import path from 'path';
import fs from 'fs';
/**
 * Custom modules
 */
import config from '@/config';
import { customLevels } from '@/config/contant';

const {
  combine,
  timestamp,
  json,
  errors,
  align,
  printf,
  colorize,
  prettyPrint,
} = winston.format;

// Ensure logs directory exists
const logDir = path.join(process.cwd(), 'logs');
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);

// Define log format for console output
const consoleFormat = combine(
  colorize({ all: true }),
  timestamp({ format: 'YYYY-MM-DD hh:mm:ss A' }),
  errors({ stack: true }), // capture stack trace
  prettyPrint(),
  align(),
  printf(({ timestamp, level, message, ...meta }) => {
    const metaStr = Object.keys(meta).length
      ? `\n${JSON.stringify(meta, null, 2)}`
      : '';
    return `${timestamp} [${level}]: ${message} ${metaStr}`;
  }),
);

// Define rotating file transport
const fileTransport = new winston.transports.DailyRotateFile({
  filename: path.join(logDir, 'app-%DATE%.log'),
  datePattern: 'YYYY-MM-DD',
  zippedArchive: true,
  maxSize: '10m',
  maxFiles: '30d', // keep 30 days of logs
});

// Define separate error log file
const errorFileTransport = new winston.transports.DailyRotateFile({
  filename: path.join(logDir, 'error-%DATE%.log'),
  level: 'error',
  datePattern: 'YYYY-MM-DD',
  zippedArchive: true,
  maxSize: '10m',
  maxFiles: '30d',
});

// Define the transports array to hold diffrent logging transports
const transports: winston.transport[] = [];

// Add file transports in all non-test environments
if (config.NODE_ENV !== 'test') {
  transports.push(fileTransport, errorFileTransport);
}

// Always add console in development
if (config.NODE_ENV !== 'production') {
  transports.push(
    new winston.transports.Console({
      format: consoleFormat,
    }),
  );
}

winston.addColors(customLevels.colors);

const logger = winston.createLogger({
  levels: customLevels.levels,
  level: config.LOG_LEVEL || 'info', // default ,
  format: combine(timestamp(), errors({ stack: true }), json()),
  transports,
  silent: config.NODE_ENV === 'test', // disable logging in test environment
});

export { logger };
