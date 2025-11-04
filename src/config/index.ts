/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

/**
 * Node Modules
 */
import dotenv from 'dotenv';
import { z } from 'zod';

dotenv.config();

const _1H_IN_MILLISECONDS = 1000 * 60 * 60;

const envSchema = z.object({
  PORT: z.coerce.number().default(3000),
  NODE_ENV: z.enum(['development', 'production', 'test']),
  WINDOW_MS: z.number().default(_1H_IN_MILLISECONDS),
  MONGO_URI: z.string().nonempty(),
  LOG_LEVEL: z
    .enum(['error', 'warn', 'info', 'http', 'verbose', 'debug', 'silly'])
    .default('info'),
  JWT_ACCESS_SECRET: z.string().nonempty(),
  JWT_REFRESH_SECRET: z.string().nonempty(),
  JWT_PASSWORD_RESET_SECRET: z.string().nonempty(),
  ACCESS_TOKEN_EXPIRY: z.string().nonempty(),
  REFRESH_TOKEN_EXPIRY: z.string().nonempty(),
  CLOUDINARY_CLOUD_NAME: z.string().optional(),
  CLOUDINARY_API_KEY: z.string().optional(),
  CLOUDINARY_API_SECRET: z.string().optional(),
  WHITELIST_ADMINS_MAIL: z
    .array(z.string().email())
    .default(['psparwez.dev.com', 'info@psparwez.com']),
  defaultResLimit: z.coerce.number().default(20),
  defaultResOffset: z.coerce.number().default(0),
  SMTP_HOST: z.string().nonempty(),
  SMTP_PORT: z.number().default(465),
  SMTP_EMAIL_FROM: z.string().nonempty(),
  SMTP_AUTH_USERNAME: z.string().nonempty(),
  SMTP_AUTH_PASSWORD: z.string().nonempty(),
  CLIENT_ORIGIN: z.string().nonempty(),
});

let config: z.infer<typeof envSchema>;

try {
  config = envSchema.parse(process.env);
} catch (error) {
  console.error('Invalid environment variables:', error);
  process.exit(1);
}

export default config;
