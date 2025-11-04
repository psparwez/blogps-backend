/**
 * @copyright 2025 psparwez
 * @license Apache-2.0
 */

/**
 * Node modules
 */
import jwt from 'jsonwebtoken';

/**
 * Types
 */
import { Types } from 'mongoose';
import { JwtPayload } from 'jsonwebtoken';

export type ResetLinkPayload = { email: string };
/**
 * Custom modules
 */
import config from '@/config';

export const generateAccessToken = (userId: Types.ObjectId): string => {
  return jwt.sign({ userId }, config.JWT_ACCESS_SECRET, {
    expiresIn: config.ACCESS_TOKEN_EXPIRY as jwt.SignOptions['expiresIn'],
    subject: 'accessApi',
  });
};

export const generateRefreshToken = (userId: Types.ObjectId): string => {
  return jwt.sign({ userId }, config.JWT_REFRESH_SECRET, {
    expiresIn: config.REFRESH_TOKEN_EXPIRY as jwt.SignOptions['expiresIn'],
    subject: 'refreshToken',
  });
};

export const generatePasswordResetToken = (
  payload: ResetLinkPayload,
): string => {
  return jwt.sign(payload, config.JWT_PASSWORD_RESET_SECRET, {
    expiresIn: config.REFRESH_TOKEN_EXPIRY as jwt.SignOptions['expiresIn'],
    subject: 'refreshToken',
  });
};

export const verifyAccessToken = (token: string): string | JwtPayload => {
  return jwt.verify(token, config.JWT_ACCESS_SECRET);
};

export const verifyRefreshToken = (token: string): string | JwtPayload => {
  return jwt.verify(token, config.JWT_REFRESH_SECRET);
};

export const verifyPasswordResetToken = (
  resetToken: string,
): string | JwtPayload => {
  return jwt.verify(resetToken, config.JWT_PASSWORD_RESET_SECRET);
};
