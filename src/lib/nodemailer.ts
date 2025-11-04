/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

import config from '@/config';
import nodemailer from 'nodemailer';

const nodemailerTransport = nodemailer.createTransport({
  host: config.SMTP_HOST,
  port: config.SMTP_PORT,
  secure: true,
  pool: true,

  auth: {
    user: config.SMTP_AUTH_USERNAME,
    pass: config.SMTP_AUTH_PASSWORD,
  },
});
export default nodemailerTransport;
